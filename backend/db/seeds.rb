User.find_or_create_by!(email: "admin@test.com") { |u| u.name = "Admin" }
Task.find_or_create_by!(title: "Finish Task 6") { |t| t.description = "Write code and push to GitHub"; t.completed = false }
Task.find_or_create_by!(title: "Buy groceries") { |t| t.description = "Milk, eggs, bread"; t.completed = true }
