module Api
  module V1
    class TasksController < ApplicationController
      rescue_from ActiveRecord::RecordNotFound, with: :not_found
      rescue_from ActiveRecord::RecordInvalid, with: :unprocessable_entity

      def index
        tasks = Task.includes(:user).all
        
        tasks = tasks.where(completed: params[:completed]) if params[:completed].present?
        
        if params[:sort] == 'created_at_desc'
          tasks = tasks.order(created_at: :desc)
        else
          tasks = tasks.order(created_at: :asc)
        end
        
        page = params[:page] || 1
        per_page = params[:per_page] || 10
        tasks = tasks.limit(per_page).offset((page.to_i - 1) * per_page.to_i)

        render json: tasks, status: :ok
      end

      def show
        task = Task.find(params[:id])
        render json: task, status: :ok
      end

      def create
        task = Task.new(task_params)
        task.save!
        render json: task, status: :created
      end

      def update
        task = Task.find(params[:id])
        task.update!(task_params)
        render json: task, status: :ok
      end

      def destroy
        task = Task.find(params[:id])
        task.destroy!
        head :no_content
      end

      private

      def task_params
        params.require(:task).permit(:title, :description, :completed, :user_id)
      end

      def not_found
        render json: { error: { code: 404, message: "Task not found" } }, status: :not_found
      end

      def unprocessable_entity(e)
        render json: { error: { code: 422, message: "Validation failed", details: e.record.errors.full_messages } }, status: :unprocessable_entity
      end
    end
  end
end