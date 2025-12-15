class Note < ApplicationRecord
  belongs_to :research_group
  belongs_to :user

  scope :search, ->(query) { 
    where("title LIKE :q OR content LIKE :q", q: "%#{query}%") if query.present?
  }
end