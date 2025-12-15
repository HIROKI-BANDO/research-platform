class AnalysisResultsController < ApplicationController
  before_action :authenticate_user!
  before_action :set_research_group
  # set_analysis_result は index では不要、他アクションは無効化するため削除またはコメントアウトしてもOK

  def index
    # ▼▼▼ 修正: データ取得は行わず、ビューを表示するだけにする ▼▼▼
    # @analysis_results = policy_scope(@research_group.analysis_results)... 
  end

  # ▼▼▼ 修正: 以下のアクションは全て「準備中」としてindexへリダイレクト ▼▼▼
  def new
    redirect_to_maintenance
  end

  def create
    redirect_to_maintenance
  end

  def edit
    redirect_to_maintenance
  end

  def update
    redirect_to_maintenance
  end

  def destroy
    redirect_to_maintenance
  end

  private

  def set_research_group
    @research_group = policy_scope(ResearchGroup).find(params[:research_group_id])
  rescue ActiveRecord::RecordNotFound
    redirect_to root_path, alert: 'アクセス権限がないか、グループが存在しません'
  end

  # 共通のリダイレクト処理
  def redirect_to_maintenance
    redirect_to research_group_analysis_results_path(@research_group), alert: 'この機能は現在準備中です。'
  end
end