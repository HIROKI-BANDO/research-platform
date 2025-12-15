import { Controller } from "@hotwired/stimulus"
import { Turbo } from "@hotwired/turbo-rails"

export default class extends Controller {
  static targets = ["column"]
  static values = { groupId: String }

  connect() {
    this.csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content')
  }

  // --- ドラッグ＆ドロップ処理 (変更なし) ---
  dragStart(event) {
    event.dataTransfer.setData("text/plain", event.target.dataset.taskId)
    event.dataTransfer.effectAllowed = "move"
    event.target.style.opacity = "0.5"
    event.target.classList.add("dragging")
  }

  dragEnd(event) {
    event.target.style.opacity = "1"
    event.target.classList.remove("dragging")
    this.columnTargets.forEach(col => col.classList.remove("drag-over"))
  }

  dragEnter(event) {
    event.preventDefault()
    if (event.currentTarget.classList.contains("kanban-column")) {
      event.currentTarget.classList.add("drag-over")
    }
  }

  dragLeave(event) {
    if (event.currentTarget.classList.contains("kanban-column")) {
      event.currentTarget.classList.remove("drag-over")
    }
  }

  dragOver(event) {
    event.preventDefault()
    event.dataTransfer.dropEffect = "move"
  }

  drop(event) {
    event.preventDefault()
    const column = event.currentTarget
    column.classList.remove("drag-over")

    const taskId = event.dataTransfer.getData("text/plain")
    const card = document.querySelector(`.kanban-card[data-task-id="${taskId}"]`)
    
    if (card && column) {
      const cardsContainer = column.querySelector(".kanban-cards")
      cardsContainer.appendChild(card)
      const newStatus = column.dataset.status
      this.updateStatus(taskId, newStatus)
    }
  }

  // API通信: ステータス更新 (変更なし)
  async updateStatus(taskId, status) {
    const groupId = this.groupIdValue
    const url = `/research_groups/${groupId}/tasks/${taskId}/update_status`

    try {
      const response = await fetch(url, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-CSRF-Token": this.csrfToken,
          "Accept": "application/json"
        },
        body: JSON.stringify({ status: status })
      })

      if (!response.ok) throw new Error("Network response was not ok")
      console.log(`Task ${taskId} moved to ${status}`)
    } catch (error) {
      console.error("Error:", error)
      alert("更新に失敗しました。画面をリロードします。")
      window.location.reload()
    }
  }

  // --- 編集モーダル表示処理 (変更なし) ---
  editTask(event) {
    if (event.target.closest('.dragging')) return;

    const taskId = event.currentTarget.dataset.taskId
    const groupId = this.groupIdValue
    const url = `/research_groups/${groupId}/tasks/${taskId}/edit`
    
    fetch(url, {
      headers: {
        "Accept": "text/vnd.turbo-stream.html, text/html, application/xhtml+xml",
        "X-CSRF-Token": this.csrfToken
      }
    })
    .then(response => response.text())
    .then(html => {
      Turbo.renderStreamMessage(html)
    })
    .catch(err => console.error("Failed to fetch edit form", err))
  }
  
  // ▼▼▼ 修正箇所: 簡易フィルター機能 ▼▼▼
  filter(event) {
    const term = event.target.value.toLowerCase()
    // 親要素にコントローラーが移ったので、this.element配下のカードを検索すればOK
    const cards = this.element.querySelectorAll('.kanban-card')
    
    cards.forEach(card => {
        const text = card.textContent.toLowerCase()
        // 'block' ではなく '' にして、元々のCSS (display: flex 等) を維持する
        card.style.display = text.includes(term) ? '' : 'none'
    })
  }
}