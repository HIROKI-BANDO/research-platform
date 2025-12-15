class TasksController < ApplicationController
  before_action :authenticate_user!
  before_action :set_research_group
  before_action :set_task, only: [:edit, :update, :destroy, :update_status]
  
  after_action :verify_policy_scoped, only: :index

  def index
    @tasks = policy_scope(@research_group.tasks).includes(:phase, :user)
    @task = Task.new 
    
    @tasks_not_started = @tasks.where(status: 'not-started')
    @tasks_in_progress = @tasks.where(status: 'in-progress')
    @tasks_completed = @tasks.where(status: 'completed')
  end

  def create
    @task = @research_group.tasks.build(task_params)
    @task.user = current_user
    @task.status = 'not-started'

    if @task.save
      respond_to do |format|
        format.html { redirect_to research_group_tasks_path(@research_group), notice: 'タスクを追加しました。' }
        format.turbo_stream
      end
    else
      respond_to do |format|
        format.html { redirect_to research_group_tasks_path(@research_group), alert: "タスクの追加に失敗しました" }
        format.turbo_stream { render turbo_stream: turbo_stream.replace('task-form-frame', partial: 'form', locals: { task: @task, title: "タスク追加" }) }
      end
    end
  end

  # ▼▼▼ 修正箇所 1: edit アクション ▼▼▼
  def edit
    respond_to do |format|
      format.turbo_stream # edit.turbo_stream.erb を探しに行きます
      format.html { redirect_to research_group_tasks_path(@research_group) }
    end
  end

  # ▼▼▼ 修正箇所 2: update アクション ▼▼▼
  def update
    if @task.update(task_params)
      respond_to do |format|
        format.html { redirect_to research_group_tasks_path(@research_group), notice: 'タスクを更新しました。' }
        format.turbo_stream # update.turbo_stream.erb を使用
      end
    else
      # バリデーションエラー時の処理
      respond_to do |format|
        format.html { render :edit, status: :unprocessable_entity }
        format.turbo_stream do
          render turbo_stream: turbo_stream.replace(
            'task-form-frame', 
            partial: 'form', 
            locals: { task: @task, title: "タスク編集" }
          ), status: :unprocessable_entity
        end
      end
    end
  end

  def destroy
    @task.destroy
    respond_to do |format|
      format.html { redirect_to research_group_tasks_path(@research_group), notice: 'タスクを削除しました。' }
      format.turbo_stream
    end
  end

  def update_status
    if @task.update(status: params[:status])
      render json: { status: 'success', task: @task }
    else
      render json: { status: 'error', errors: @task.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def set_research_group
    @research_group = policy_scope(ResearchGroup).find(params[:research_group_id])
  end

  def set_task
    @task = @research_group.tasks.find(params[:id])
  end

  def task_params
    params.require(:task).permit(:text, :phase_id, :priority, :assignee, :status)
  end
end