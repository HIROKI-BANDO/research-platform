require "test_helper"

class VariablesControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get variables_index_url
    assert_response :success
  end

  test "should get new" do
    get variables_new_url
    assert_response :success
  end

  test "should get create" do
    get variables_create_url
    assert_response :success
  end

  test "should get edit" do
    get variables_edit_url
    assert_response :success
  end

  test "should get update" do
    get variables_update_url
    assert_response :success
  end

  test "should get destroy" do
    get variables_destroy_url
    assert_response :success
  end
end
