Rails.application.routes.draw do
  devise_for :users

  authenticated :user do
    root "research_groups#index", as: :authenticated_root
  end

  resources :group_memberships, only: [ :new, :create ]

  resources :research_groups do
    # ▼▼▼ 追記箇所: ダッシュボードAPIのルーティング ▼▼▼
    member do
      get 'dashboard_data' # /research_groups/:id/dashboard_data を追加
    end
    # ▼▼▼ フェーズの中に move_up/move_down を入れる（重要） ▼▼▼
    resources :phases do
      member do
        patch :move_up
        patch :move_down
      end
    end
    # ▲▲▲▲▲▲
    
    resources :tasks, only: [ :index , :create,:edit, :update, :destroy] do
      member do
        patch :update_status
      end
    end

    resources :variables
    resources :notes
    resources :analysis_results
  end

  get "up" => "rails/health#show", as: :rails_health_check
end