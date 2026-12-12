class RemoveUserIdFromTasks < ActiveRecord::Migration[8.1]
  def change
    remove_column :tasks, :user_id, :integer
  end
end