import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["template"]

  addTask(event) {
    event.preventDefault()
    const content = this.templateTarget.innerHTML.replace(/NEW_RECORD/g, new Date().getTime())
    document.getElementById("tasks-container").insertAdjacentHTML('beforeend', content)
  }

  removeTask(event) {
    event.preventDefault()
    const wrapper = event.target.closest(".nested-fields")
    const idField = wrapper.querySelector("input[name*='[id]']")
    
    if (idField) {
      wrapper.querySelector(".destroy-flag").value = "1"
      wrapper.style.display = "none"
    } else {
      wrapper.remove()
    }
  }
}