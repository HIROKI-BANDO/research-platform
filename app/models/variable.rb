class Variable < ApplicationRecord
  belongs_to :research_group

  # 🚀 修正: ステータスを4段階に変更
  # 既存データがある場合、マイグレーションでデータを移行する必要がありますが、
  # 開発中(v15)と仮定し、新しい定義に置き換えます。
  enum :status, { 
    not_started: 'not_started',             # 赤: 未着手
    collecting: 'collecting',               # 黄: 収集中
    completed_missing: 'completed_missing', # 青: 完成（欠損有）
    completed: 'completed'                  # 緑: 完成
  }, prefix: true

  # 🚀 修正: ラベル定義の更新
  def status_label
    case status
    when 'not_started' then '未着手'
    when 'collecting' then '収集中'
    when 'completed_missing' then '完成(欠損有)'
    when 'completed' then '完成'
    else '未設定'
    end
  end

  # 🚀 修正: ステータスごとの色分けクラスの更新
  # 以前の定義を変更し、新しい色（青）を追加しています
  def status_class
    case status
    when 'not_started' then 'tag-high'         # 赤 (未着手)
    when 'collecting' then 'tag-medium'        # 黄 (進行中)
    when 'completed_missing' then 'tag-info'   # 青 (新規・注意あり)
    when 'completed' then 'tag-low'            # 緑 (完了)
    else ''
    end
  end
end