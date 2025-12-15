class User < ApplicationRecord
  # Include default devise modules.
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable

  # 関連付け
  has_many :user_groups, dependent: :destroy
  has_many :research_groups, through: :user_groups
  has_many :tasks
  has_many :notes
  has_many :analysis_results

  # バリデーション
  validates :username, presence: true, uniqueness: { case_sensitive: false }

  # Deviseの認証キーを上書きするメソッド（クリーン版）
  def self.find_for_database_authentication(warden_conditions)
    conditions = warden_conditions.dup
    if (username = conditions.delete(:username))
      where(conditions.to_h).where(["lower(username) = :value", { value: username.downcase }]).first
    elsif (email = conditions.delete(:email))
      where(conditions.to_h).where(["lower(email) = :value", { value: email.downcase }]).first
    else
      where(conditions.to_h).first
    end
  end
end