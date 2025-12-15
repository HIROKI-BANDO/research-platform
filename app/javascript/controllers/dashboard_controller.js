import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = [ "modal", "title", "content" ]
  
  static values = {
    groupId: Number,
    phases: Array,
    tasks: Array,
    variables: Object,
    users: Array
  }

  // モーダルを開く
  openDetail(event) {
    const detailType = event.currentTarget.dataset.detail
    const modal = document.getElementById("detail-modal")
    
    if (modal) {
      modal.style.display = "flex"
      modal.setAttribute("aria-hidden", "false")
      
      this.modalTargetElement = modal
      this.titleTargetElement = modal.querySelector(".modal-header h2")
      this.contentTargetElement = modal.querySelector("#detail-modal-content")
      
      // ロード画面
      this.contentTargetElement.innerHTML = `<div style="text-align: center; padding: 3rem; color: #666;"><i class="fas fa-spinner fa-spin fa-2x"></i><br><span style="margin-top:0.5rem; display:inline-block;">データを読み込んでいます...</span></div>`
      
      this.fetchDashboardData(detailType)
    }
  }

  // モーダルを閉じる
  close(event) {
    if (event) event.preventDefault()
    const modal = document.getElementById("detail-modal")
    if (modal) {
      modal.style.display = "none"
      modal.setAttribute("aria-hidden", "true")
    }
  }

  async fetchDashboardData(detailType) {
    const url = `/research_groups/${this.groupIdValue}/dashboard_data`
    
    try {
      const response = await fetch(url, {
        headers: { 'Accept': 'application/json' }
      })
      
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`)
      
      const data = await response.json()
      
      this.phasesValue = data.progress_data
      this.tasksValue = data.active_tasks
      this.variablesValue = data.variables_summary
      this.usersValue = data.collaborators

      switch(detailType) {
        case 'progress': this.renderProgress(); break;
        case 'tasks': this.renderTasks(); break;
        case 'variables': this.renderVariables(); break;
        case 'collaborators': this.renderCollaborators(); break;
      }
      
    } catch (error) {
      console.error("Fetch error:", error)
      this.titleTargetElement.textContent = 'エラー'
      this.contentTargetElement.innerHTML = `<p style="color: #dc3545; text-align: center; padding: 2rem;">データの取得に失敗しました。<br>ページを更新して再度お試しください。</p>`
    }
  }

  // --- レンダリング用メソッド ---

  // 1. 全体進捗の詳細 (修正: スクショのデザインに合わせる)
  renderProgress() {
    this.titleTargetElement.textContent = '全体進捗の詳細'
    
    if (!this.phasesValue || this.phasesValue.length === 0) {
      this.contentTargetElement.innerHTML = '<p class="text-muted">フェーズが設定されていません。</p>';
      return;
    }

    const phasesHtml = this.phasesValue.map(phase => {
      const progress = phase.progress || 0; 
      // スクショのような濃い色のバー
      const barColor = '#2c3e50'; 
      
      return `
      <div style="margin-bottom: 2rem;">
        <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; align-items: flex-end;">
          <span style="font-weight: 600; font-size: 1rem; color: #333;">${phase.name}</span>
          <span style="font-size: 1rem; font-weight: bold; color: #333;">
            ${progress}%
          </span>
        </div>
        <div class="progress-bar" style="height: 12px; background-color: #e9ecef; border-radius: 6px; overflow: hidden;">
          <div class="progress-fill" style="width: ${progress}%; height: 100%; background-color: ${barColor}; border-radius: 6px; transition: width 0.5s ease;"></div>
        </div>
      </div>
    `}).join('')

    this.contentTargetElement.innerHTML = `
      <div class="detail-section" style="padding: 0.5rem;">
        <h4 style="margin-bottom: 1.5rem; font-weight: bold; color: #2c3e50; border-bottom: 1px solid #eee; padding-bottom: 0.5rem;">フェーズ別進捗</h4>
        ${phasesHtml}
      </div>
    `
  }

  // 2. アクティブタスクの詳細 (修正: スクショのレイアウトとtextプロパティ対応)
  renderTasks() {
    this.titleTargetElement.textContent = 'アクティブタスクの詳細'
    const activeTasks = this.tasksValue || []
    
    if (activeTasks.length === 0) {
      this.contentTargetElement.innerHTML = `
        <div style="padding: 1rem; border-bottom: 1px solid #eee;">
          <h4 style="margin-bottom: 1rem; font-weight: bold; color: #2c3e50;">未完了タスク (0件)</h4>
          <p class="text-muted">現在進行中のタスクはありません。</p>
        </div>`;
      return;
    }

    // 優先度バッジのスタイル定義 (スクショに近い色味)
    const getPriorityBadge = (p) => {
      if (p === 'high')   return `<span style="background: #ffebee; color: #c62828; padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">高</span>`;
      if (p === 'medium') return `<span style="background: #fff3e0; color: #ef6c00; padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">中</span>`;
      if (p === 'low')    return `<span style="background: #e8f5e9; color: #2e7d32; padding: 2px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: bold;">低</span>`;
      return '';
    };

    // ステータスバッジのスタイル定義
    const getStatusBadge = (s) => {
      if (s === 'in-progress') return `<span style="background: #fff8e1; color: #f57f17; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: bold;">進行中</span>`;
      if (s === 'not-started') return `<span style="background: #ffebee; color: #c62828; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: bold;">未着手</span>`;
      return `<span style="background: #f5f5f5; color: #666; padding: 4px 12px; border-radius: 20px; font-size: 0.8rem; font-weight: bold;">${s}</span>`;
    };

    const tasksHtml = activeTasks.map(task => {
      // 修正: task.name ではなく task.text を使用
      const taskName = task.text || '名称なし';
      const assignee = task.assignee ? `(担当: ${task.assignee})` : '(担当: 未定)';

      return `
      <div style="padding: 1rem; background: #fff; border-radius: 4px; margin-bottom: 0.5rem; display: flex; align-items: center; justify-content: space-between; border: 1px solid #f0f0f0; box-shadow: 0 1px 2px rgba(0,0,0,0.02);">
        <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
          <span style="font-weight: bold; color: #333; font-size: 0.95rem;">${taskName}</span>
          <span style="color: #666; font-size: 0.9rem;">${assignee}</span>
          ${getPriorityBadge(task.priority)}
        </div>
        <div>
          ${getStatusBadge(task.status)}
        </div>
      </div>
    `}).join('')

    this.contentTargetElement.innerHTML = `
      <div class="detail-section">
        <h4 style="margin-bottom: 1rem; font-weight: bold; color: #2c3e50; padding-bottom: 0.5rem; border-bottom: 1px solid #eee;">未完了タスク (${activeTasks.length}件)</h4>
        <div style="background: #f9f9f9; padding: 0.5rem; border-radius: 6px;">
          ${tasksHtml}
        </div>
      </div>
    `
  }

  // 3. データ変数の詳細
  renderVariables() {
    this.titleTargetElement.textContent = 'データ変数の詳細'
    const { not_started, collecting, completed_missing, completed, incomplete_list } = this.variablesValue || {}

    const getBadge = (status) => {
      switch(status) {
        case 'not_started': return '<span style="background:#ffebee; color:#c62828; font-size:0.7rem; padding:2px 8px; border-radius:10px; font-weight:bold;">未着手</span>';
        case 'collecting': return '<span style="background:#fff3e0; color:#ef6c00; font-size:0.7rem; padding:2px 8px; border-radius:10px; font-weight:bold;">収集中</span>';
        case 'completed_missing': return '<span style="background:#e3f2fd; color:#1565c0; font-size:0.7rem; padding:2px 8px; border-radius:10px; font-weight:bold;">欠損有</span>';
        default: return '';
      }
    };

    const listHtml = (incomplete_list || []).map(v => `
       <li style="padding: 0.8rem 0; border-bottom: 1px solid #eee;">
         <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom: 0.2rem;">
            <strong style="color: #2c3e50;">${v.name}</strong>
            ${getBadge(v.status)}
         </div>
         <span style="font-size: 0.85rem; color: #7f8c8d; line-height: 1.4; display:block;">${v.definition || '定義なし'}</span>
       </li>
    `).join('')

    this.contentTargetElement.innerHTML = `
      <div class="detail-section" style="margin-bottom: 2rem;">
        <h4 style="margin-bottom:1rem; color: #2c3e50;">ステータス概要</h4>
        <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem;">
          <div style="background:#fff; padding:1rem; border-radius:8px; border:1px solid #eee; text-align:center;">
            <h5 style="color: #c62828; margin-bottom:0.5rem; font-size:0.9rem;">未着手</h5>
            <span style="font-size: 1.8rem; font-weight:bold; color: #333;">${not_started || 0}</span>
          </div>
          <div style="background:#fff; padding:1rem; border-radius:8px; border:1px solid #eee; text-align:center;">
            <h5 style="color: #f39c12; margin-bottom:0.5rem; font-size:0.9rem;">収集中</h5>
            <span style="font-size: 1.8rem; font-weight:bold; color: #333;">${collecting || 0}</span>
          </div>
          <div style="background:#fff; padding:1rem; border-radius:8px; border:1px solid #eee; text-align:center;">
            <h5 style="color: #2980b9; margin-bottom:0.5rem; font-size:0.9rem;">完成 (欠損有)</h5>
            <span style="font-size: 1.8rem; font-weight:bold; color: #333;">${completed_missing || 0}</span>
          </div>
          <div style="background:#fff; padding:1rem; border-radius:8px; border:1px solid #eee; text-align:center;">
            <h5 style="color: #27ae60; margin-bottom:0.5rem; font-size:0.9rem;">完成</h5>
            <span style="font-size: 1.8rem; font-weight:bold; color: #333;">${completed || 0}</span>
          </div>
        </div>
      </div>
      <div class="detail-section">
        <h4 style="margin-bottom: 1rem; color: #2c3e50;">対応が必要な変数リスト</h4>
        <ul style="list-style: none; padding-left: 0; max-height: 300px; overflow-y: auto;">
          ${listHtml || '<li class="text-muted">対応が必要な変数はありません。</li>'}
        </ul>
      </div>
    `
  }

  // 4. 共同編集者の詳細
  renderCollaborators() {
    this.titleTargetElement.textContent = '共同編集者の詳細'
    const users = this.usersValue || []

    const usersHtml = users.map(user => {
      const progress = user.total_tasks > 0 ? Math.round((user.completed_tasks / user.total_tasks) * 100) : 0
      
      return `
      <div class="dashboard-card" style="padding: 1.2rem; background: white; border: 1px solid #eee; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.05); margin-bottom: 0;">
        <div style="margin-bottom: 1rem;">
          <h4 style="margin: 0; font-size: 1rem; color: #2c3e50; font-weight: bold;">${user.username || 'Unknown'}</h4>
        </div>
        <div>
            <div style="display:flex; justify-content:space-between; font-size:0.9rem; margin-bottom:0.4rem; color: #333;">
                <span>${user.completed_tasks} / ${user.total_tasks} 件完了</span>
            </div>
            <div class="progress-bar" style="height: 8px; background-color: #ecf0f1; border-radius: 4px; overflow: hidden;">
                <div class="progress-fill" style="width: ${progress}%; height: 100%; background-color: var(--secondary, #3498db); border-radius: 4px; transition: width 0.5s ease;"></div>
            </div>
        </div>
      </div>
    `}).join('')

    this.contentTargetElement.innerHTML = `
      <div class="detail-section">
        <h4 style="margin-bottom: 1rem; font-weight: bold; color: #2c3e50; padding-bottom: 0.5rem; border-bottom: 1px solid #eee;">メンバー別タスク状況</h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem;">
          ${usersHtml}
        </div>
      </div>
    `
  }
}