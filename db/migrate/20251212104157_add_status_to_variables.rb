class AddStatusToVariables < ActiveRecord::Migration[7.2]
  def change
    add_column :variables, :status, :string
  end
end
