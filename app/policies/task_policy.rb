class TaskPolicy < ResearchGroupContextPolicy
  def update_status?
    user_is_member?
  end

  class Scope < Scope
    def resolve
      scope.joins(phase: :research_group).where(research_groups: { id: user.research_group_ids })
    end
  end
end