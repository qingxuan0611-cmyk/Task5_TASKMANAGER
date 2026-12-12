user = User.create!(name: "Admin", email: "admin@test.com")
Task.create!(title: "Finish Task 6", description: "Write code and push to GitHub", completed: false, user: user)
Task.create!(title: "Buy groceries", description: "Milk, eggs, bread", completed: true, user: user)