class CreateTasks < ActiveRecord::Migration[7.2]
  def change
    create_table :tasks do |t|
      t.references :phase, null: false, foreign_key: true
      t.references :user, null: false, foreign_key: true
      t.string :text
      t.string :status
      t.string :priority

      t.timestamps
    end
    add_index :tasks, [:phase_id, :status]
  end
end
