class ApplicationController < ActionController::Base
  include Pundit::Authorization

  before_action :configure_permitted_parameters, if: :devise_controller?

  rescue_from Pundit::NotAuthorizedError, with: :user_not_authorized
  rescue_from ActiveRecord::RecordNotFound, with: :record_not_found

  def after_sign_in_path_for(resource)
    research_groups_path
  end

  private

  def user_not_authorized
    flash[:alert] = "アクセス権限がありません。"
    redirect_to(request.referrer || research_groups_path)
  end

  def record_not_found
    flash[:alert] = "データが見つかりません。"
    redirect_to research_groups_path
  end

  protected

  def configure_permitted_parameters
    devise_parameter_sanitizer.permit(:sign_up, keys: [:username, :email])
    devise_parameter_sanitizer.permit(:account_update, keys: [:username, :email])
  end
end