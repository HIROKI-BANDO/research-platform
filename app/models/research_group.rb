class ResearchGroup < ApplicationRecord
  has_secure_password :group_password, validations: false

  has_many :user_groups, dependent: :destroy
  has_many :users, through: :user_groups
  has_many :phases, dependent: :destroy
  has_many :variables, dependent: :destroy
  has_many :notes, dependent: :destroy
  has_many :analysis_results, dependent: :destroy
  has_many :tasks, through: :phases
  
  validates :name, presence: true, uniqueness: true
end