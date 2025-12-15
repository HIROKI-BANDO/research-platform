// app/javascript/controllers/modal_controller.js

import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["dialog"]

  connect() {
    console.log("Modal controller connected")
  }

  open(event) {
    // ▼▼▼ この行を削除しました (event.preventDefault()) ▼▼▼
    // Turbo Frameのリクエストを邪魔しないようにします
    this.dialogTarget.style.display = "flex"
  }

  close(event) {
    event.preventDefault()
    this.dialogTarget.style.display = "none"
  }

  closeBackground(event) {
    if (event.target === this.dialogTarget) {
      this.close(event)
    }
  }
}