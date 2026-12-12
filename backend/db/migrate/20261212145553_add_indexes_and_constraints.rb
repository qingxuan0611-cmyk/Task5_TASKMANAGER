class AddIndexesAndConstraints < ActiveRecord::Migration[8.1]
  def change
    add_index :tasks, :completed
    add_index :tasks, :created_at
    
    remove_foreign_key :tasks, :users
    add_foreign_key :tasks, :users, on_delete: :cascade
  end
end