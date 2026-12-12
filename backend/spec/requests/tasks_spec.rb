require 'rails_helper'

RSpec.describe "Api::V1::Tasks", type: :request do
  describe "GET /api/v1/tasks" do
    it "returns http success" do
      get "/api/v1/tasks"
      expect(response).to have_http_status(:success)
    end
  end

  describe "GET /api/v1/tasks/:id" do
    it "returns 404 for a non-existent task" do
      get "/api/v1/tasks/999999"
      expect(response).to have_http_status(:not_found)
      expect(JSON.parse(response.body)["error"]["code"]).to eq(404)
    end
  end

  describe "POST /api/v1/tasks" do
    it "returns 422 when validation fails" do
      post "/api/v1/tasks", params: { task: { description: "No title" } }
      expect(response).to have_http_status(:unprocessable_entity)
      expect(JSON.parse(response.body)["error"]["code"]).to eq(422)
    end
  end
end