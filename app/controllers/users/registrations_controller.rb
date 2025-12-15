class Users::RegistrationsController < Devise::RegistrationsController
  # devise_controller? が true の場合に configure_permitted_parameters メソッドを呼ぶ
  before_action :configure_permitted_parameters, if: :devise_controller?

  protected

  # Deviseのパラメータ（:sign_up や :account_update）に :username を追加許可する
  def configure_permitted_parameters
    devise_parameter_sanitizer.permit(:sign_up, keys: [:username])
    devise_parameter_sanitizer.permit(:account_update, keys: [:username])
  end
end