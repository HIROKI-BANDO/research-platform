class GroupJoinService
  attr_reader :group, :error_message # 外部から結果を取得できるようにする

  def initialize(user:, name:, password:)
    @user = user
    @name = name
    @password = password
    @group = nil
    @error_message = nil
  end

  def call
    find_group
    authenticate_password
    add_user_to_group
    true # 成功
  rescue => e
    @error_message = e.message
    false # 失敗
  end

  private

  def find_group
    @group = ResearchGroup.find_by(name: @name)
    raise "グループが見つかりません" unless @group
  end

  def authenticate_password
    # Chat 1 で has_secure_password を使っているので authenticate メソッドが使える
    raise "パスワードが正しくありません" unless @group.authenticate_group_password(@password)
  end

  def add_user_to_group
    # 既に所属している場合は何もしない
    return if @group.users.include?(@user)
    
    # 新規参加者は 'member' ロールで追加
    UserGroup.create!(user: @user, research_group: @group, role: 'member')
  end
end