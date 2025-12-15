class PhasePolicy < ResearchGroupContextPolicy

  def create?
    user_is_member?
  end
  
  # index, show, update はメンバーならOK (親クラスのまま)
  def move_up?
    update?
  end

  def move_down?
    update?
  end
  
  class Scope < ResearchGroupContextPolicy::Scope
    # 親クラスの resolve でフィルタリング済み
  end
end