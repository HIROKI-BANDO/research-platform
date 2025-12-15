require "test_helper"

class AnalysisResultsControllerTest < ActionDispatch::IntegrationTest
  test "should get index" do
    get analysis_results_index_url
    assert_response :success
  end

  test "should get new" do
    get analysis_results_new_url
    assert_response :success
  end

  test "should get create" do
    get analysis_results_create_url
    assert_response :success
  end

  test "should get edit" do
    get analysis_results_edit_url
    assert_response :success
  end

  test "should get update" do
    get analysis_results_update_url
    assert_response :success
  end

  test "should get destroy" do
    get analysis_results_destroy_url
    assert_response :success
  end
end
