class GroupMembershipsController < ApplicationController
  before_action :authenticate_user!

  def new
  end

  def create
    group = ResearchGroup.find_by(name: params[:name])

    if group && group.authenticate_group_password(params[:group_password])
      if group.users.include?(current_user)
        redirect_to research_group_path(group), notice: "すでにこのグループに参加しています。"
      else
        UserGroup.create!(user: current_user, research_group: group, role: 'member')
        redirect_to research_group_path(group), notice: "グループに参加しました！"
      end
    else
      flash.now[:alert] = "グループ名またはパスワードが間違っています。"
      render :new, status: :unprocessable_entity
    end
  end
end