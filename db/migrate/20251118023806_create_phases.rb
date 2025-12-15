class CreatePhases < ActiveRecord::Migration[7.2]
  def change
    create_table :phases do |t|
      t.references :research_group, null: false, foreign_key: true
      t.string :name
      t.text :description
      t.date :start_date
      t.date :end_date
      t.string :status
      t.integer :order
      t.string :owners

      t.timestamps
    end
    add_index :phases, [:research_group_id, :order]
  end
end
