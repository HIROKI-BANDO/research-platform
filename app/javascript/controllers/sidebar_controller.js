import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["sidebar", "overlay"]

  toggleMobile() {
    this.sidebarTarget.classList.toggle("active")
    this.toggleOverlay()
  }

  close() {
    this.sidebarTarget.classList.remove("active")
    this.toggleOverlay()
  }

  toggleOverlay() {
    if (this.sidebarTarget.classList.contains("active")) {
      this.overlayTarget.style.display = "block"
    } else {
      this.overlayTarget.style.display = "none"
    }
  }
}