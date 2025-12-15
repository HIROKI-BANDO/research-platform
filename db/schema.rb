# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[7.2].define(version: 2025_12_12_112147) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "plpgsql"

  create_table "analysis_results", force: :cascade do |t|
    t.bigint "research_group_id", null: false
    t.bigint "user_id", null: false
    t.string "title"
    t.text "content"
    t.string "tags"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["research_group_id"], name: "index_analysis_results_on_research_group_id"
    t.index ["user_id"], name: "index_analysis_results_on_user_id"
  end

  create_table "notes", force: :cascade do |t|
    t.bigint "research_group_id", null: false
    t.bigint "user_id", null: false
    t.string "title"
    t.text "content"
    t.string "tags"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["research_group_id"], name: "index_notes_on_research_group_id"
    t.index ["user_id"], name: "index_notes_on_user_id"
  end

  create_table "phases", force: :cascade do |t|
    t.bigint "research_group_id", null: false
    t.string "name"
    t.text "description"
    t.date "start_date"
    t.date "end_date"
    t.string "status"
    t.integer "order"
    t.string "owners"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["research_group_id", "order"], name: "index_phases_on_research_group_id_and_order"
    t.index ["research_group_id"], name: "index_phases_on_research_group_id"
  end

  create_table "research_groups", force: :cascade do |t|
    t.string "name"
    t.string "group_password_digest"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["name"], name: "index_research_groups_on_name", unique: true
  end

  create_table "tasks", force: :cascade do |t|
    t.bigint "phase_id", null: false
    t.bigint "user_id", null: false
    t.string "text"
    t.string "status"
    t.string "priority"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.string "assignee"
    t.index ["phase_id", "status"], name: "index_tasks_on_phase_id_and_status"
    t.index ["phase_id"], name: "index_tasks_on_phase_id"
    t.index ["user_id"], name: "index_tasks_on_user_id"
  end

  create_table "user_groups", force: :cascade do |t|
    t.bigint "user_id", null: false
    t.bigint "research_group_id", null: false
    t.string "role", default: "member", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["research_group_id"], name: "index_user_groups_on_research_group_id"
    t.index ["user_id"], name: "index_user_groups_on_user_id"
  end

  create_table "users", force: :cascade do |t|
    t.string "email", default: "", null: false
    t.string "encrypted_password", default: "", null: false
    t.string "reset_password_token"
    t.datetime "reset_password_sent_at"
    t.datetime "remember_created_at"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.string "username"
    t.index ["email"], name: "index_users_on_email", unique: true
    t.index ["reset_password_token"], name: "index_users_on_reset_password_token", unique: true
  end

  create_table "variables", force: :cascade do |t|
    t.bigint "research_group_id", null: false
    t.string "name"
    t.text "definition"
    t.text "calculation"
    t.string "source"
    t.string "url"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.string "status"
    t.string "missing_years_note"
    t.index ["research_group_id", "name"], name: "index_variables_on_research_group_id_and_name", unique: true
    t.index ["research_group_id"], name: "index_variables_on_research_group_id"
  end

  add_foreign_key "analysis_results", "research_groups"
  add_foreign_key "analysis_results", "users"
  add_foreign_key "notes", "research_groups"
  add_foreign_key "notes", "users"
  add_foreign_key "phases", "research_groups"
  add_foreign_key "tasks", "phases"
  add_foreign_key "tasks", "users"
  add_foreign_key "user_groups", "research_groups"
  add_foreign_key "user_groups", "users"
  add_foreign_key "variables", "research_groups"
end
