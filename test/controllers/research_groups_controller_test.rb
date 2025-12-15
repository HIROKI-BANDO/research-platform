require "test_helper"

class ResearchGroupsControllerTest < ActionDispatch::IntegrationTest
  test "should get new" do
    get research_groups_new_url
    assert_response :success
  end

  test "should get create" do
    get research_groups_create_url
    assert_response :success
  end
end
