class CreateVariables < ActiveRecord::Migration[7.2]
  def change
    create_table :variables do |t|
      t.references :research_group, null: false, foreign_key: true
      t.string :name
      t.text :definition
      t.text :calculation
      t.string :source
      t.string :url

      t.timestamps
    end
    add_index :variables, [:research_group_id, :name], unique: true
  end
end
