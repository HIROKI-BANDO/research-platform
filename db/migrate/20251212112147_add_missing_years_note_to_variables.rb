class AddMissingYearsNoteToVariables < ActiveRecord::Migration[7.2]
  def change
    add_column :variables, :missing_years_note, :string
  end
end
