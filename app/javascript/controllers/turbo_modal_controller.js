// app/javascript/controllers/turbo_modal_controller.js

import { Controller } from "@hotwired/stimulus"

// 研究メモ専用のモーダルコントローラー
export default class extends Controller {
  static targets = ["dialog"]

  connect() {
    console.log("TurboModal controller connected")
  }

  // Turbo Frameの読み込み完了時に自動で呼ばれる
  open(event) {
    console.log("TurboModal open called")
    
    // 強制的に表示 (CSSの競合を防ぐため !important 的な処理)
    this.dialogTarget.style.display = "flex"
    this.dialogTarget.style.opacity = "1"
    this.dialogTarget.style.visibility = "visible"
  }

  // モーダルを閉じる
  close(event) {
    if (event) event.preventDefault()
    
    this.dialogTarget.style.display = "none"
    
    // 中身をクリアして次回の表示バグを防ぐ
    const frame = this.dialogTarget.querySelector("turbo-frame")
    if (frame) {
      frame.src = null
      frame.innerHTML = ""
    }
  }

  // 背景クリックで閉じる
  closeBackground(event) {
    if (event.target === this.dialogTarget) {
      this.close(event)
    }
  }
}