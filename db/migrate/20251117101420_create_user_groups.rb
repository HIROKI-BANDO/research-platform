class CreateUserGroups < ActiveRecord::Migration[7.2]
  def change
    create_table :user_groups do |t|
      t.references :user, null: false, foreign_key: true
      t.references :research_group, null: false, foreign_key: true
      t.string :role, null: false, default: 'member'

      t.timestamps
    end
  end
end
