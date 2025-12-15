class AddAssigneeToTasks < ActiveRecord::Migration[7.2]
  def change
    add_column :tasks, :assignee, :string
  end
end
