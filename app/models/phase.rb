class Phase < ApplicationRecord
  belongs_to :research_group
  has_many :tasks, dependent: :destroy

  # 担当者を配列として保存
  serialize :owners, coder: JSON

  # タスクも一緒に保存するための設定
  accepts_nested_attributes_for :tasks, allow_destroy: true, reject_if: :all_blank

  validates :name, presence: true
  validates :order, presence: true

  # 順序通りに並べる
  scope :ordered, -> { order(order: :asc) }

  # 先頭・末尾判定（矢印ボタンの表示制御用）
  def first_in_list?
    !research_group.phases.where('phases.order < ?', self.order).exists?
  end

  def last_in_list?
    !research_group.phases.where('phases.order > ?', self.order).exists?
  end
end