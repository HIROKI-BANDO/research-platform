class ResearchGroupContextPolicy < ApplicationPolicy
  def index?
    user_is_member?
  end

  def show?
    user_is_member?
  end

  def create?
    user_is_member?
  end

  def new?
    create?
  end

  def update?
    user_is_member?
  end

  def edit?
    update?
  end

  def destroy?
    user_is_member?
  end

  private

  def research_group
    record.respond_to?(:research_group) ? record.research_group : nil
  end

  def user_is_member?
    return false if research_group.nil?
    research_group.users.include?(user)
  end

  class Scope < ApplicationPolicy::Scope
    def resolve
      scope.joins(:research_group).where(research_groups: { id: user.research_group_ids })
    end
  end
end