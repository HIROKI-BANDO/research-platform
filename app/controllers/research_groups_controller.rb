
class ResearchGroupsController < ApplicationController
  before_action :authenticate_user!
  after_action :verify_authorized, except: [:index, :new, :create]
  after_action :verify_policy_scoped, only: :index

  def index
    # 自分が所属しているグループ一覧を表示
    @research_groups = policy_scope(ResearchGroup)
  end

  def show
    @research_group = policy_scope(ResearchGroup).find(params[:id])
    authorize @research_group

    # --- ダッシュボード表示用データの計算 ---
    
    # 全タスク
    tasks = @research_group.tasks
    total_tasks = tasks.count
    
    completed_tasks = tasks.where(status: :completed).count
    
    # 進捗率 (0除算回避)
    @overall_progress = total_tasks > 0 ? (completed_tasks.to_f / total_tasks * 100).round : 0
    
    # アクティブタスク数 (完了以外)
    # ここは where.not なので status: :completed シンボルでOK
    @active_tasks_count = tasks.where.not(status: :completed).count
    
    # 変数データ数
    @variables_count = @research_group.variables.count
    
    # 共同編集者数
    @collaborators_count = @research_group.users.count

    # タイムライン表示用 (フェーズ一覧)
    @phases = @research_group.phases.order(:order)
  end

  def dashboard_data
    @research_group = policy_scope(ResearchGroup).find(params[:id])
    authorize @research_group

    # 1. フェーズごとの進捗率計算
    # includes(:tasks) でN+1問題を回避しつつ、メモリ上で計算
    progress_data = @research_group.phases.includes(:tasks).order(:order).map do |phase|
      total = phase.tasks.size
      # Taskモデルの status: completed (enum定義) を判定
      done = phase.tasks.count { |t| t.status_completed? }
      percent = total > 0 ? (done.to_f / total * 100).round : 0
      
      { 
        id: phase.id, 
        name: phase.name, 
        progress: percent 
      }
    end
    
    # 2. 変数の集計 (4段階ステータス)
    variables = @research_group.variables
    variables_summary = {
      total: variables.count,
      not_started: variables.try(:status_not_started)&.count || 0,
      collecting: variables.try(:status_collecting)&.count || 0,
      completed_missing: variables.try(:status_completed_missing)&.count || 0,
      completed: variables.try(:status_completed)&.count || 0,
      incomplete_list: variables.where.not(status: :completed)
                                .select(:id, :name, :definition, :status)
    }

    # 3. 共同編集者の進捗状況
    collaborators_data = @research_group.users.map do |user|
      user_tasks = @research_group.tasks.where(assignee: user.username)
      total = user_tasks.count
      done = user_tasks.where(status: :completed).count
      
      {
        id: user.id,
        username: user.username,
        email: user.email,
        total_tasks: total,
        completed_tasks: done
      }
    end

    # 4. アクティブタスク
    # 重要: Taskモデルのカラム名は 'text' なので明示的に取得
    active_tasks = @research_group.tasks.where.not(status: :completed)
                                  .select(:id, :text, :assignee, :status, :priority)

    render json: {
      progress_data: progress_data,
      active_tasks: active_tasks,
      variables_summary: variables_summary,
      collaborators: collaborators_data
    }
  end
  
  
  def new
    @research_group = ResearchGroup.new
    authorize @research_group
  end

  def create
    @research_group = ResearchGroup.new(research_group_params)
    authorize @research_group

    if @research_group.save
      UserGroup.create!(user: current_user, research_group: @research_group, role: 'admin')
      redirect_to @research_group, notice: "グループ「#{@research_group.name}」を作成しました。"
    else
      render :new, status: :unprocessable_entity
    end
  end

  private

  def research_group_params
    params.require(:research_group).permit(:name, :group_password)
  end
end