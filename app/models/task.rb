class Task < ApplicationRecord
  belongs_to :phase
  belongs_to :user

  # ▼▼▼ 修正: Rails 7.1以降の新しい enum 構文に変更 ▼▼▼
  # キーワード引数(_prefix)ではなく、位置引数またはオプションハッシュとして渡します
  enum :status, {
    not_started: 'not-started',
    in_progress: 'in-progress',
    completed: 'completed'
  }, prefix: true

  enum :priority, {
    low: 'low',
    medium: 'medium',
    high: 'high'
  }, prefix: true

  # バリデーション
  validates :text, presence: true
  validates :status, presence: true

  # ビューでの表示用メソッド
  def priority_i18n
    I18n.t("enums.task.priority.#{priority}", default: priority)
  end

  # ビューやコントローラーでの判定用エイリアス
  # prefix: true を設定しているため、自動生成されるのは status_completed? 等ですが、
  # 既存コードとの互換性のためにこれらのメソッドを残しています。
  def completed?
    status_completed?
  end

  def in_progress?
    status_in_progress?
  end

  def not_started?
    status_not_started?
  end
end