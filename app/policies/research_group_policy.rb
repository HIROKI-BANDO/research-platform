class ResearchGroupPolicy < ApplicationPolicy
  def index?
    true
  end

  def show?
    record.users.include?(user)
  end

  def dashboard_data?
    show?
  end
  
  def create?
    user.present?
  end

  def new?
    create?
  end

  def update?
    record.users.include?(user)
  end

  def destroy?
    record.users.include?(user)
  end

  class Scope < ApplicationPolicy::Scope
    def resolve
      user.research_groups
    end
  end
end