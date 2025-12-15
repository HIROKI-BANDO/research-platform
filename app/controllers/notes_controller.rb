class NotesController < ApplicationController
  before_action :authenticate_user!
  before_action :set_research_group
  before_action :set_note, only: [:edit, :update, :destroy]

  after_action :verify_authorized, except: :index
  after_action :verify_policy_scoped, only: :index

  def index
    @q = params[:q]
    @notes = policy_scope(@research_group.notes)
             .search(@q)
             .includes(:user)
             .order(created_at: :desc) # 新しい順に表示するのが一般的です
  end

  def new
    @note = @research_group.notes.build
    authorize @note
  end

  def create
    @note = @research_group.notes.build(note_params)
    @note.user = current_user
    authorize @note

    if @note.save
      respond_to do |format|
        format.html { redirect_to research_group_notes_path(@research_group), notice: 'メモを追加しました。' }
        format.turbo_stream do
          render turbo_stream: [
            # 1. リストの先頭に追加
            turbo_stream.prepend("notes_list", partial: "note", locals: { note: @note }),
            # 2. 「メモがありません」メッセージがあれば消す
            turbo_stream.remove("no_notes_message"),
            # 3. モーダルを空にして閉じる
            turbo_stream.update("modal", ""),
            # 4. フラッシュメッセージを表示（任意：application.html.erbにflash表示領域がある場合）
            # turbo_stream.update("flash", partial: "layouts/flash") 
          ]
        end
      end
    else
      render :new, status: :unprocessable_entity
    end
  end

  def edit
  end

  def update
    if @note.update(note_params)
      respond_to do |format|
        format.html { redirect_to research_group_notes_path(@research_group), notice: 'メモを更新しました。' }
        format.turbo_stream do
          render turbo_stream: [
            # 1. 該当のカードを新しい内容で置換
            turbo_stream.replace(@note, partial: "note", locals: { note: @note }),
            # 2. モーダルを閉じる
            turbo_stream.update("modal", "")
          ]
        end
      end
    else
      render :edit, status: :unprocessable_entity
    end
  end

  def destroy
    @note.destroy
    respond_to do |format|
      format.html { redirect_to research_group_notes_path(@research_group), notice: 'メモを削除しました。' }
      format.turbo_stream do
        render turbo_stream: [
          # 1. 該当のカードを画面から削除
          turbo_stream.remove(@note)
        ]
      end
    end
  end

  private

  def set_research_group
    @research_group = policy_scope(ResearchGroup).find(params[:research_group_id])
  rescue ActiveRecord::RecordNotFound
    redirect_to root_path, alert: 'アクセス権限がないか、グループが存在しません'
  end

  def set_note
    @note = @research_group.notes.find(params[:id])
    authorize @note
  end

  def note_params
    params.require(:note).permit(:title, :content, :tags)
  end
end