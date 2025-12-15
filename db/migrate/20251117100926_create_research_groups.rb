class CreateResearchGroups < ActiveRecord::Migration[7.2]
  def change
    create_table :research_groups do |t|
      t.string :name
      t.string :group_password_digest

      t.timestamps
    end
    add_index :research_groups, :name, unique: true
  end
end
