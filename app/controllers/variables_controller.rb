class VariablesController < ApplicationController
  before_action :authenticate_user!
  before_action :set_research_group
  before_action :set_variable, only: [:edit, :update, :destroy]
  after_action :verify_authorized, except: :index
  after_action :verify_policy_scoped, only: :index

  def index
    @variables = policy_scope(@research_group.variables)
  end

  def new
    @variable = @research_group.variables.build
    # 🚀 修正: デフォルト値を設定
    @variable.status ||= 'not_started'
    authorize @variable
  end

  def create
    @variable = @research_group.variables.build(variable_params)
    authorize @variable

    # 🚀 修正: Turbo Streamに対応
    respond_to do |format|
      if @variable.save
        format.html { redirect_to research_group_variables_path(@research_group), notice: '変数を追加しました。' }
        format.turbo_stream # create.turbo_stream.erb を呼び出す
      else
        format.html { render :new, status: :unprocessable_entity }
        # エラー時はモーダルの中身だけ再描画
        format.turbo_stream { render turbo_stream: turbo_stream.replace("variable_modal_content", partial: "new", locals: { variable: @variable }) }
      end
    end
  end

  def edit
  end

  def update
    # 🚀 修正: Turbo Streamに対応
    respond_to do |format|
      if @variable.update(variable_params)
        format.html { redirect_to research_group_variables_path(@research_group), notice: '変数を更新しました。' }
        format.turbo_stream # update.turbo_stream.erb を呼び出す
      else
        format.html { render :edit, status: :unprocessable_entity }
        # エラー時はモーダルの中身だけ再描画
        format.turbo_stream { render turbo_stream: turbo_stream.replace("variable_modal_content", partial: "edit", locals: { variable: @variable }) }
      end
    end
  end

  def destroy
    @variable.destroy
    redirect_to research_group_variables_path(@research_group), notice: '変数を削除しました。', status: :see_other
  end

  private

  def set_research_group
    @research_group = policy_scope(ResearchGroup).find(params[:research_group_id])
  end

  def set_variable
    @variable = @research_group.variables.find(params[:id])
    authorize @variable
  end

  def variable_params
    # 🚀 修正: 全カラムを許可
    params.require(:variable).permit(:name, :definition, :calculation, :source, :url, :status, :missing_years_note)
  end
end