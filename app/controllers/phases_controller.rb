class PhasesController < ApplicationController
  before_action :authenticate_user!
  before_action :set_research_group
  before_action :set_phase, only: [:edit, :update, :destroy, :move_up, :move_down]
  
  after_action :verify_authorized, except: [:index]
  after_action :verify_policy_scoped, only: :index

  def index
    @phases = policy_scope(@research_group.phases).ordered.includes(:tasks)
  end

  def new
    @phase = @research_group.phases.new
    @phase.start_date = Date.today
    @phase.end_date = Date.today + 1.month
    @phase.tasks.build(priority: 'medium')
    authorize @phase
    # new.html.erb がレンダリングされます
  end

  def create
    @phase = @research_group.phases.new(phase_params)
    max_order = @research_group.phases.maximum(:order) || 0
    @phase.order = max_order + 1
    
    authorize @phase

    if @phase.save
      respond_to do |format|
        format.html { redirect_to research_group_phases_path(@research_group), notice: '追加しました' }
        format.turbo_stream # create.turbo_stream.erb を使用
      end
    else
      render :new, status: :unprocessable_entity
    end
  end

  def edit
    @phase.tasks.build(priority: 'medium') if @phase.tasks.empty?
    # edit.html.erb がレンダリングされます
  end

  def update
    if @phase.update(phase_params)
      respond_to do |format|
        format.html { redirect_to research_group_phases_path(@research_group), notice: '更新しました' }
        format.turbo_stream # update.turbo_stream.erb を使用
      end
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @phase.destroy
    respond_to do |format|
      format.html { redirect_to research_group_phases_path(@research_group), notice: '削除しました', status: :see_other }
      format.turbo_stream # destroy.turbo_stream.erb を使用
    end
  end

  # --- 順序変更 ---
  # app/controllers/phases_controller.rb の該当箇所のみ修正

  # --- 順序変更 ---
  def move_up
    authorize @phase, :update?
    previous = @research_group.phases.where('phases.order < ?', @phase.order).order(order: :desc).first
    
    if previous
      swap_order(@phase, previous)
      respond_to do |format|
        format.html { redirect_to research_group_phases_path(@research_group), status: :see_other }
        format.turbo_stream { render :move } # move.turbo_stream.erb を呼び出す
      end
    else
      redirect_to research_group_phases_path(@research_group), status: :see_other
    end
  end

  def move_down
    authorize @phase, :update?
    next_phase = @research_group.phases.where('phases.order > ?', @phase.order).order(order: :asc).first
    
    if next_phase
      swap_order(@phase, next_phase)
      respond_to do |format|
        format.html { redirect_to research_group_phases_path(@research_group), status: :see_other }
        format.turbo_stream { render :move } # move.turbo_stream.erb を呼び出す
      end
    else
      redirect_to research_group_phases_path(@research_group), status: :see_other
    end
  end

  private

  def set_research_group
    @research_group = policy_scope(ResearchGroup).find(params[:research_group_id])
  end

  def set_phase
    @phase = @research_group.phases.find(params[:id])
    authorize @phase
  end

  def swap_order(p1, p2)
    Phase.transaction do
      p1.order, p2.order = p2.order, p1.order
      p1.save!
      p2.save!
    end
  end

  def phase_params
    params.require(:phase).permit(
      :name, :description, :start_date, :end_date, :order,
      owners: [],
      tasks_attributes: [:id, :text, :priority, :assignee, :status, :user_id, :_destroy]
    ).merge(owners: params[:phase][:owners]&.reject(&:blank?) || [])
  end
end