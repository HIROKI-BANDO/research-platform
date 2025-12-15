        // -----------------------------------------------------------------
        // ブロック 1/5: アプリケーション状態管理 (state)
        // -----------------------------------------------------------------
        
        const state = {
            currentUser: null,
            currentGroup: null,
            isLoggedIn: false,
            isSidebarCollapsed: false, 
            groups: [],
            users: ["山田太郎", "佐藤花子", "鈴木一郎"], 
            phases: [
                {
                    id: 1,
                    name: "問題設定と仮説構築",
                    description: "研究テーマの明確化と分析仮説の設定。関連文献のレビューを通じて研究の位置づけを明確にする。",
                    startDate: "2023-09-01",
                    endDate: "2023-09-30",
                    owners: ["山田太郎"],
                    status: "completed",
                    order: 1,
                    milestones: [
                        { id: 1, text: "研究テーマの決定", assignee: "山田太郎", status: "completed", priority: "high" },
                        { id: 2, text: "仮説の設定", assignee: "山田太郎", status: "completed", priority: "high" },
                        { id: 3, text: "関連文献のレビュー完了", assignee: "山田太郎", status: "completed", priority: "medium" }
                    ]
                },
                {
                    id: 2,
                    name: "データ収集と前処理",
                    description: "内閣府、総務省、日本銀行などの公開統計データを収集。欠損値の補完と外れ値の処理を実施。",
                    startDate: "2023-10-01",
                    endDate: "2023-11-30",
                    owners: ["山田太郎", "佐藤花子"],
                    status: "in-progress",
                    order: 2,
                    milestones: [
                        { id: 4, text: "GDPデータの収集完了", assignee: "山田太郎", status: "completed", priority: "medium" },
                        { id: 5, text: "失業率データの収集完了", assignee: "佐藤花子", status: "completed", priority: "medium" },
                        { id: 6, text: "物価指数データの収集完了", assignee: "山田太郎", status: "completed", priority: "medium" },
                        { id: 7, text: "金利データの収集完了", assignee: "佐藤花子", status: "in-progress", priority: "high" },
                        { id: 8, text: "データのクリーニング完了", assignee: "山田太郎", status: "not-started", priority: "low" }
                    ]
                },
                {
                    id: 3,
                    name: "回帰分析の実行",
                    description: "基本モデルの構築と回帰係数の算出。多重共線性のチェックとモデル適合度の評価を実施。",
                    startDate: "2023-12-01",
                    endDate: "2024-01-15",
                    owners: ["佐藤花子"],
                    status: "upcoming",
                    order: 3,
                    milestones: [
                        { id: 9, text: "基本モデルの構築完了", assignee: "佐藤花子", status: "not-started", priority: "medium" },
                        { id: 10, text: "回帰係数の算出完了", assignee: "佐藤花子", status: "not-started", priority: "medium" },
                        { id: 11, text: "多重共線性のチェック完了", assignee: "佐藤花子", status: "not-started", priority: "low" },
                        { id: 12, text: "モデル適合度の評価完了", assignee: "佐藤花子", status: "not-started", priority: "low" }
                    ]
                }
            ],
            variables: [
                {
                    id: 1,
                    name: "gdp_growth",
                    definition: "実質GDP成長率（前年比）",
                    calculation: "(当年GDP - 前年GDP) / 前年GDP × 100",
                    source: "内閣府",
                    url: "https://www.esri.cao.go.jp/jp/sna/menu.html"
                },
                {
                    id: 2,
                    name: "unemployment",
                    definition: "完全失業率（季節調整値）",
                    calculation: "完全失業者数 ÷ 労働力人口 × 100",
                    source: "総務省",
                    url: "https://www.stat.go.jp/data/roudou/index.html"
                },
                {
                    id: 3,
                    name: "inflation_cpi",
                    definition: "消費者物価指数（総合）",
                    calculation: "基準年（例: 2020年）を100とした指数",
                    source: "総務省",
                    url: "https://www.stat.go.jp/data/cpi/index.html"
                },
                {
                    id: 4,
                    name: "interest_short",
                    definition: "短期金利（無担保コールレート）",
                    calculation: "日銀の政策金利（無担保コールレート）",
                    source: "日本銀行",
                    url: "https://www.boj.or.jp/statistics/market/short/short.htm"
                },
                {
                    id: 5,
                    name: "export_index_very_long_name_test",
                    definition: "輸出数量指数",
                    calculation: "輸出数量の指数（基準年=2020）",
                    source: "財務省",
                    url: ""
                }
            ],
            notes: [
                {
                    id: 1,
                    title: "GDPデータの収集について",
                    content: "内閣府のHPから四半期データをダウンロード。2000年以降のデータを使用予定。季節調整済み系列を使用する。",
                    tags: ["データ気づき", "GDP"],
                    createdAt: "2023-10-15"
                },
                {
                    id: 2,
                    title: "回帰分析の変数選択",
                    content: "説明変数としてGDP成長率、失業率、インフレ率を使用。被説明変数は政策金利。",
                    tags: ["分析アイデア", "回帰分析"],
                    createdAt: "2023-10-10"
                }
            ],
            analysisResults: [
                {
                    id: 1,
                    title: "GDP成長率と失業率の相関",
                    content: "2000年〜2020年のデータで散布図を作成。弱い負の相関が見られる。回帰分析の基礎データとして使用。",
                    tags: ["相関分析", "GDP", "失業率"],
                    image: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAACoCAMAAABt9SM9AAAAOVBMVEX///9OTk7p6ekWFhbm5ub6+vpiYmI8PDzo6Ojh4eHj4+Pb29vT09OsrKzKysoqKiojIyN/f38xMTHCj4K8AAAECUlEQVR4nO3d63aqMBQGYBAbbRdEVd3/OmdSQoMmqcK+jdneT/Z/k2BPyiQkE0+bAAAAAAAAAAAAAAAAAAAAAAAAAADAb4q52Ww2g72uK8+VnO7bda/XNcfd2sEX/jN+5+v6q2P/cZ2v6/Zjx+rX8Xo8LgP/Z8vXdd/v9Uv6uD4+m0wmc/+35+PxeJyPj8djO9sPjseT+lQyHq+n9Xg8/pfb/fF4PJ7OK+exsTwfj8cTnA7v+fJ8PByP/8p0uD4ej8fz+HxYp/N4PPw4Ho/n8/V4PPw4Ho/H8wHq8fDjeDx+Oh6Px/P18PBjeDwePxyPx/MF9Xg8Hn84Ho/n6/F4/OE4PJ4PIK/H4/Hw43g8fq4eD/8xHo/Hnw+L9fDweDxeB/c34vF4PPx5PXg8Ho/H4/V4PB4P/x+Px+PxeDweD/8xHo/H4/F4vB4P/xGPx+PxeDwePxx/D4/H4/HweLwePx6Px+Px+Ph6/PgMgI/H4/F4/Hj8GYCmx+PxePz4+HEdDx6Px+Px+PF4/Nng8Xg8Ho/Hj8d/Hw+Wx+PxeDw/Ho/HnwWeHx6Px+PxeDwev51nPR4Ph8Xj8Xg8Hn8WvB4P/wgPj8fj8Xg8Hr+d5/V4PNx/PZ6vBwAAAAAAAAAAAAAAAAAAAAAAgD9Wc6W3E6u7R+j5jC4vT5e7FvFvC2Xw/jE2Xy53L3V/P7x8yqF9uHzN4f20ePzu8Pz++XT5lCP5fLm8fMjh/aK8fMrh/bK8fNzh/bi8fMrh/bq8fMrh/dK8fMrh/X55+RTtT5fXjxt+p/x+efmU7U+X16+bH27L9+Pyy/t5eX2++eE2r30+XX6p/uX248fT5dfqz2+/3+VXe6i/XN4/bh8vv7V+uX0+XH5t/XL7cT+8fNrhfby8fMrh/XJ5+ZTtT5fXj9t/uX25vHzyIYe3l8vLl/d/3E6vHzeflh/efry8fPzh/ZfL68fNf58uHz04fNzh/ZB88tjhfZo8+XwAAAAAAAAAAAAAAAAAAAAAAAD+1e+A5wM9Hzc+v16vl8u1Wq1+/gC8Xq/Xa7VarebzuYwX3b+o+jH63u/3+/1+/9/v9/s9fr/f73P5/X6/f6vFfL/f73f7/f4Nq7vK+P1+//+tFuu7/X6/t/b7/X7/v7Xg+/1+/1eK/X6/3+/P8n4/X36p+eX19fXj9+v19fX14/f7+WdOvp/vj/eT5z8eD8ejP8x8Ph4Oh+NxOByOw/H4/2z5/8/f7/f7j8eT7/f7j8djPjwev5VvPR6Pz+Pz8Xg8Hn8V+8/z+fE4H4/H4z6eL/fX58vxeDz+vJ4vh+N8PJ4P8vV4/P9p+vB8Pp+Px+PxeDwev53p8PB4Pp+Px/P1E/H4/HpzMdHh4ej8fj8TwfHn8GeDwev1UfHo/HpzUeD4fD4XgcDofD4XAAAAAAAAAAAAAAAAAAAAAAAAAAAL/qF1pM0EwM0sWPAAAAAElFTkSuQmCC", 
                    createdAt: "2023-11-20"
                }
            ]
        };

        let focusedElementBeforeModal = null;
        let currentOpenModal = null;
        
        // 🚀 v14追加: 確認モーダル用のコールバック
        let confirmCallback = null;


        // -----------------------------------------------------------------
        // ブロック 2/5: 認証と基本UI制御 (DOM取得, ナビゲーション, 状態保存, モーダル)
        // -----------------------------------------------------------------

        // DOM要素の取得
        const navLinks = document.querySelectorAll('.nav-link');
        const pages = document.querySelectorAll('.page');
        const modals = document.querySelectorAll('.modal');
        const authModal = document.getElementById('auth-modal');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        const authTabs = document.querySelectorAll('.auth-tab');
        const authForms = document.querySelectorAll('.auth-form');
        const sampleBanner = document.getElementById('sample-banner');
        const detailModal = document.getElementById('detail-modal');
        const sidebar = document.getElementById('sidebar');
        const mainContent = document.getElementById('main-content');
        const sidebarOverlay = document.getElementById('sidebar-overlay');
        const menuToggles = document.querySelectorAll('.menu-toggle'); 
        const taskModal = document.getElementById('task-modal');
        const taskForm = document.getElementById('task-form');
        const addTaskBtn = document.getElementById('add-task-btn');
        const kanbanBoard = document.getElementById('kanban-board');
        const kanbanColumns = document.querySelectorAll('.kanban-column');
        const noteSearch = document.getElementById('note-search');
        const noteTagFilter = document.getElementById('note-tag-filter');
        const analysisSearch = document.getElementById('analysis-search');
        const analysisTagFilter = document.getElementById('analysis-tag-filter');
        const priorityFilter = document.getElementById('priority-filter');
        
        // 🚀 v14追加: アラート/確認モーダルのDOM
        const alertModal = document.getElementById('alert-modal');
        const alertModalTitle = document.getElementById('alert-modal-title');
        const alertModalText = document.getElementById('alert-modal-text');
        const alertModalOk = document.getElementById('alert-modal-ok');
        const confirmModal = document.getElementById('confirm-modal');
        const confirmModalTitle = document.getElementById('confirm-modal-title');
        const confirmModalText = document.getElementById('confirm-modal-text');
        const confirmModalOk = document.getElementById('confirm-modal-ok');
        const confirmModalCancel = document.getElementById('confirm-modal-cancel');
        const loginError = document.getElementById('login-error');
        const registerError = document.getElementById('register-error');


        // ページ遷移関数
        function navigateToPage(pageId) {
            navLinks.forEach(l => {
                l.classList.remove('active');
                l.removeAttribute('aria-current'); 
            });
            const activeLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
                activeLink.setAttribute('aria-current', 'page'); 
            }
            
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === pageId) {
                    page.classList.add('active');
                }
            });

            if (window.innerWidth <= 992) {
                sidebar.classList.remove('active');
                sidebarOverlay.style.display = 'none';
            }
        }

        // ローカルストレージから状態を復元
        function loadStateFromStorage() {
            // 🚀 v15修正: v14 -> v15
            const savedState = localStorage.getItem('economicsResearchPlatformV15'); 
            if (savedState) {
                const parsed = JSON.parse(savedState);
                state.groups = parsed.groups || [];
                state.isLoggedIn = parsed.isLoggedIn || false;
                state.currentUser = parsed.currentUser || null;
                state.currentGroup = parsed.currentGroup || null;
                state.isSidebarCollapsed = parsed.isSidebarCollapsed || false; 
                
                if (state.isLoggedIn && state.currentGroup) {
                    const groupData = state.groups.find(g => g.name === state.currentGroup);
                    if (groupData) {
                        state.phases = groupData.phases || state.phases;
                        state.variables = groupData.variables || state.variables;
                        state.notes = groupData.notes || state.notes;
                        state.analysisResults = groupData.analysisResults || state.analysisResults;
                        state.users = groupData.users || ["デフォルトユーザー"]; 
                    }
                }
            }
            updateSidebarUI();
        }

        // 状態をローカルストレージに保存
        function saveStateToStorage() {
            /*
            if (state.isLoggedIn && state.currentGroup) {
                let groupIndex = state.groups.findIndex(g => g.name === state.currentGroup);
                const groupData = {
                    name: state.currentGroup,
                    password: state.groups[groupIndex]?.password,
                    phases: state.phases,
                    variables: state.variables,
                    notes: state.notes,
                    analysisResults: state.analysisResults,
                    users: state.users 
                };
                
                if (groupIndex === -1) {
                    state.groups.push(groupData);
                } else {
                    state.groups[groupIndex] = groupData;
                }
            }
            
            // 🚀 v15修正: v14 -> v15
            localStorage.setItem('economicsResearchPlatformV15', JSON.stringify({ 
                groups: state.groups,
                isLoggedIn: state.isLoggedIn,
                currentUser: state.currentUser,
                currentGroup: state.currentGroup,
                isSidebarCollapsed: state.isSidebarCollapsed 
            }));
            */ //
        }

        // 変数のステータスを判定
        function getVariableStatus(variable) {
            const hasName = variable.name && variable.name.trim() !== '';
            const hasDefinition = variable.definition && variable.definition.trim() !== '';
            const hasSource = variable.source && variable.source.trim() !== '';
            const hasCalculation = variable.calculation && variable.calculation.trim() !== '';
            const hasUrl = variable.url && variable.url.trim() !== '';
            
            if (hasName && hasDefinition && hasSource && hasCalculation && hasUrl) return 'complete';
            if (hasName && hasDefinition && hasSource) return 'partial';
            return 'incomplete';
        }

        // 変数のステータスを集計
        function countVariableStatuses() {
            const counts = { complete: 0, partial: 0, incomplete: 0, total: state.variables.length };
            state.variables.forEach(variable => {
                counts[getVariableStatus(variable)]++;
            });
            return counts;
        }

        // 変数ステータスタグを取得
        function getVariableStatusTag(variable) {
            const status = getVariableStatus(variable);
            switch(status) {
                case 'complete': return '<span class="tag tag-low">完成</span>';
                case 'partial': return '<span class="tag tag-medium">ほぼ完成</span>';
                default: return '<span class="tag tag-high">情報不足</span>';
            }
        }

        // 優先度タグを取得
        function getPriorityTag(priority) {
            switch(priority) {
                case 'high': return '<span class="tag tag-high">高</span>';
                case 'medium': return '<span class="tag tag-medium">中</span>';
                case 'low': return '<span class="tag tag-low">低</span>';
                default: return '';
            }
        }


        // 初期化
        function init() {
            //loadStateFromStorage(); //
            updateUIForLoginState();
            renderAllPages();
            populateGroupSelect();
            setupEventListeners();
        }

        // 全ページをレンダリング
        function renderAllPages() {
            renderResearchHome();
            renderResearchPlan();
            renderTaskManagement();
            renderDataDictionary();
            renderResearchNotes(); 
            renderAnalysisResults(); 
            updateVariableStatusDisplay();
        }

        // ログイン状態に応じてUIを更新
        function updateUIForLoginState() {
            const authButtonsContainers = document.querySelectorAll('.auth-buttons');
            
            if (state.isLoggedIn) {
                sampleBanner.style.display = 'none';
                authButtonsContainers.forEach(container => {
                    container.innerHTML = `
                        <div class="user-info">
                            <div class="user-avatar">${state.currentUser ? state.currentUser.charAt(0).toUpperCase() : 'U'}</div>
                            <div>
                                <div>${state.currentUser}</div>
                                <div style="font-size: 0.8rem; color: #757575;">${state.currentGroup}</div>
                            </div>
                        </div>
                        <button class="btn btn-outline" id="logout-btn-${container.id}">
                            <i class="fas fa-sign-out-alt"></i> ログアウト
                        </button>
                    `;
                });
                document.querySelectorAll('[id^="logout-btn-"]').forEach(btn => {
                    btn.addEventListener('click', logout);
                });
            } else {
                sampleBanner.style.display = 'block';
                authButtonsContainers.forEach(container => {
                    
                    // 🔽 ここを書き換える 🔽
                    container.innerHTML = `
                        <a href="/users/sign_in" class="btn btn-primary">
                            <i class="fas fa-sign-in-alt"></i> ログイン
                        </a>
                        <a href="/users/sign_up" class="btn btn-outline">
                            <i class="fas fa-user-plus"></i> 新規登録
                        </a>
                    `;
                    // 🔼 ここまで 🔼
                });
                
                // 🔽 以下のボタン用イベントリスナーは不要になるので削除（またはコメントアウト） 🔽
                /*
                document.querySelectorAll('.login-btn-trigger').forEach(btn => {
                    btn.addEventListener('click', () => openAuthModal('login'));
                });
                document.querySelectorAll('.register-btn-trigger').forEach(btn => {
                    btn.addEventListener('click', () => openAuthModal('register'));
                });
                */
            }
            updateSidebarUI();
        }

        // ログイン処理
        function login(username, groupName, password) {
            // 🚀 v14修正: エラーメッセージの表示
            loginError.textContent = '';
            loginError.style.display = 'none';

            if (group && group.password === password) {
                state.isLoggedIn = true;
                state.currentUser = username;
                state.currentGroup = groupName;
                state.phases = group.phases;
                state.variables = group.variables;
                state.notes = group.notes;
                state.analysisResults = group.analysisResults;
                state.users = group.users || [username]; 
                
                saveStateToStorage();
                updateUIForLoginState();
                renderAllPages();
                
                showAlert(`ようこそ ${username} さん！`, 'ログイン成功'); 
                closeModal(authModal);
            } else {
                // 🚀 v14修正: エラーメッセージの表示
                loginError.textContent = 'グループ名またはパスワードが正しくありません。';
                loginError.style.display = 'block';
            }
        }

        // 新規登録処理
        function register(username, groupName, password) {
            // 🚀 v14修正: エラーメッセージの表示
            registerError.textContent = '';
            registerError.style.display = 'none';

            if (state.groups.some(g => g.name === groupName)) {
                // 🚀 v14修正: エラーメッセージの表示
                registerError.textContent = 'このグループ名は既に使用されています。';
                registerError.style.display = 'block';
                return;
            }
            
            const newUsers = [username, "佐藤花子", "鈴木一郎"]; 
            
            const newGroup = {
                name: groupName,
                password: password,
                phases: JSON.parse(JSON.stringify(state.phases)).map(phase => {
                    phase.owners = [username];
                    phase.milestones.forEach(m => m.assignee = username);
                    return phase;
                }),
                variables: JSON.parse(JSON.stringify(state.variables)),
                notes: JSON.parse(JSON.stringify(state.notes)),
                analysisResults: JSON.parse(JSON.stringify(state.analysisResults)),
                users: newUsers
            };
            
            state.groups.push(newGroup);
            state.isLoggedIn = true;
            state.currentUser = username;
            state.currentGroup = groupName;
            
            state.phases = newGroup.phases;
            state.variables = newGroup.variables;
            state.notes = newGroup.notes;
            state.analysisResults = newGroup.analysisResults;
            state.users = newGroup.users;
            
            saveStateToStorage();
            updateUIForLoginState();
            populateGroupSelect();
            renderAllPages();
            
            showAlert(`グループ「${groupName}」を作成しました！ようこそ ${username} さん！`, '登録完了');
            closeModal(authModal);
        }

        // ログアウト処理
        function logout() {
            state.isLoggedIn = false;
            state.currentUser = null;
            state.currentGroup = null;
            
            // 🚀 v15修正: v14 -> v15
            localStorage.removeItem('economicsResearchPlatformV15'); 
            window.location.reload();
        }

        // グループ選択を設定
        function populateGroupSelect() {
            const groupSelect = document.getElementById('login-group');
            groupSelect.innerHTML = '<option value="">グループを選択</option>';
            state.groups.forEach(group => {
                const option = document.createElement('option');
                option.value = group.name;
                option.textContent = group.name;
                groupSelect.appendChild(option);
            });
        }

        // モーダル制御
        // 🚀 v15修正: モーダル開放時に背景コンテンツを非活性化
        function openModal(modal) {
            focusedElementBeforeModal = document.activeElement;
            
            // 背景コンテンツをスクリーンリーダーから隠し、操作を無効化
            sidebar.setAttribute('aria-hidden', 'true');
            mainContent.setAttribute('aria-hidden', 'true');
            sidebar.inert = true;
            mainContent.inert = true;

            modal.style.display = 'flex';
            currentOpenModal = modal; 

            const focusableElements = modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            const firstFocusableElement = focusableElements[0];
            
            if (firstFocusableElement) {
                firstFocusableElement.focus();
            }
        }
        
        // 🚀 v15修正: モーダルクローズ時に背景コンテンツを復元
        function closeModal(modal) {
            modal.style.display = 'none';
            currentOpenModal = null; 

            // 背景コンテンツの非活性化を解除
            sidebar.removeAttribute('aria-hidden');
            mainContent.removeAttribute('aria-hidden');
            sidebar.inert = false;
            mainContent.inert = false;

            if (focusedElementBeforeModal) {
                focusedElementBeforeModal.focus();
            }
        }
        
        function openAuthModal(tab) {
            // 🚀 v14修正: エラーメッセージをリセット
            loginError.textContent = '';
            loginError.style.display = 'none';
            registerError.textContent = '';
            registerError.style.display = 'none';
            
            openModal(authModal);
            switchAuthTab(tab);
        }
        function switchAuthTab(tab) {
            authTabs.forEach(t => t.classList.remove('active'));
            authForms.forEach(f => f.classList.remove('active'));
            document.querySelector(`.auth-tab[data-tab="${tab}"]`).classList.add('active');
            document.getElementById(`${tab}-form`).classList.add('active');
        }

        // 🚀 v14追加: アラートモーダル表示
        function showAlert(message, title = '通知') {
            alertModalTitle.textContent = title;
            alertModalText.textContent = message;
            openModal(alertModal);
        }

        // 🚀 v14追加: 確認モーダル表示
        function showConfirm(message, callback, title = '確認', okText = '削除', okClass = 'btn-danger') {
            confirmModalTitle.textContent = title;
            confirmModalText.textContent = message;
            confirmModalOk.textContent = okText;
            
            // 既存のクラスをリセット
            confirmModalOk.className = "btn";
            confirmModalOk.classList.add(okClass); // 新しいクラスを追加

            confirmCallback = callback; // 'はい' が押されたときに実行する関数を保存
            openModal(confirmModal);
        }

        // サイドバートグル関数
        function toggleSidebar() {
            const isMobile = window.innerWidth <= 992;
            
            if (isMobile) {
                sidebar.classList.toggle('active');
                sidebarOverlay.style.display = sidebar.classList.contains('active') ? 'block' : 'none';
            } else {
                state.isSidebarCollapsed = !state.isSidebarCollapsed;
                updateSidebarUI();
                saveStateToStorage(); 
            }
        }
        
        // サイドバーのUIを状態に基づいて更新
        function updateSidebarUI() {
            if (state.isSidebarCollapsed) {
                sidebar.classList.add('collapsed');
                mainContent.classList.add('full-width');
            } else {
                sidebar.classList.remove('collapsed');
                mainContent.classList.remove('full-width');
            }
        }
    
    // -----------------------------------------------------------------
        // ブロック 3/5: 各ページのレンダリング (ホーム, 計画, タスク)
        // -----------------------------------------------------------------

        // 研究ホームのレンダリング
        function renderResearchHome() {
            const timeline = document.getElementById('research-timeline');
            timeline.innerHTML = '';
            
            const sortedPhases = [...state.phases].sort((a, b) => a.order - b.order);
            
            sortedPhases.slice(0, 3).forEach(phase => {
                const timelineItem = document.createElement('div');
                timelineItem.className = 'timeline-item-compact';
                const statusClass = getStatusClass(phase.status);
                
                timelineItem.innerHTML = `
                    <div class="timeline-phase">フェーズ ${phase.order} - <span class="${statusClass}">${getStatusText(phase.status)}</span></div>
                    <div class="timeline-content-compact">
                        <h4>${phase.name}</h4>
                        <p>${phase.description}</p>
                    </div>
                `;
                timeline.appendChild(timelineItem);
            });
            
            updateOverallProgress();
            updateActiveTasksCount();
            updateVariableStatusDisplay();
        }

        // 変数ステータス表示を更新
        function updateVariableStatusDisplay() {
            const counts = countVariableStatuses();
            const statusSummary = document.getElementById('variable-status-summary');
            statusSummary.innerHTML = `
                <div class="status-item"><div class="status-dot status-complete"></div><span>${counts.complete} 完成</span></div>
                <div class="status-item"><div class="status-dot status-partial"></div><span>${counts.partial} ほぼ完成</span></div>
                <div class="status-item"><div class="status-dot status-incomplete"></div><span>${counts.incomplete} 情報不足</span></div>
            `;
            document.getElementById('data-variables-count').textContent = counts.total;
        }

        // 全体進捗を更新
        function updateOverallProgress() {
            const allTasks = state.phases.flatMap(phase => phase.milestones);
            const totalMilestones = allTasks.length;
            const completedMilestones = allTasks.filter(m => m.status === 'completed').length;
            
            const overallProgress = totalMilestones > 0 ? Math.round((completedMilestones / totalMilestones) * 100) : 0;
            
            document.getElementById('overall-progress').textContent = `${overallProgress}% 完了`;
            document.querySelector('.progress-fill.progress-primary').style.width = `${overallProgress}%`;
        }

        // アクティブタスク数を更新
        function updateActiveTasksCount() {
            let activeTasks = 0;
            state.phases.forEach(phase => {
                phase.milestones.forEach(milestone => {
                    if (milestone.status !== 'completed') {
                        activeTasks++;
                    }
                });
            });
            document.getElementById('active-tasks').textContent = activeTasks;
            // 🚀 v15修正: ダミーの文言を変更
            document.querySelector('.clickable-card[data-detail="tasks"] p').textContent = `うち ${Math.floor(activeTasks / 3)} 件が期限間近 (仮)`;
        }

        // 研究計画ページのレンダリング (ガントチャート含む)
        function renderResearchPlan() {
            const phasesContainer = document.getElementById('research-phases');
            const ganttContainer = document.getElementById('gantt-chart');
            phasesContainer.innerHTML = '';
            ganttContainer.innerHTML = '';
            
            const sortedPhases = [...state.phases].sort((a, b) => a.order - b.order);

            let minDate = new Date('9999-12-31');
            let maxDate = new Date('1970-01-01');
            let hasDates = false;
            
            sortedPhases.forEach(phase => {
                if (phase.startDate) {
                    hasDates = true;
                    if (new Date(phase.startDate) < minDate) minDate = new Date(phase.startDate);
                }
                if (phase.endDate) {
                    hasDates = true;
                    if (new Date(phase.endDate) > maxDate) maxDate = new Date(phase.endDate);
                }
            });

            if (!hasDates) {
                ganttContainer.innerHTML = "<p>日付が設定されたフェーズがありません。</p>";
                minDate = new Date();
                maxDate = new Date();
            }

            minDate.setDate(minDate.getDate() - 7);
            maxDate.setDate(maxDate.getDate() + 7);

            const totalDays = Math.max((maxDate - minDate) / (1000 * 60 * 60 * 24), 1);

            sortedPhases.forEach((phase, index) => {
                // 1. フェーズ詳細カード
                const statusIcon = getStatusIcon(phase.status);
                const statusClass = getStatusClass(phase.status);
                
                const phaseElement = document.createElement('div');
                phaseElement.className = 'phase-card';
                phaseElement.setAttribute('data-phase-id', phase.id);
                phaseElement.innerHTML = `
                    <div class="phase-header">
                        <h3>${phase.name}</h3>
                        <div style="display: flex; align-items: center; gap: 1rem;">
                            <div class="phase-status ${statusClass}">
                                ${statusIcon} ${getStatusText(phase.status)}
                            </div>
                            <div class="phase-order-controls">
                                <button class="order-btn move-up-btn" data-id="${phase.id}" ${index === 0 ? 'disabled' : ''} aria-label="順序を上に"><i class="fas fa-arrow-up"></i></button>
                                <button class="order-btn move-down-btn" data-id="${phase.id}" ${index === sortedPhases.length - 1 ? 'disabled' : ''} aria-label="順序を下に"><i class="fas fa-arrow-down"></i></button>
                            </div>
                        </div>
                    </div>
                    <p><strong>目的:</strong> ${phase.description}</p>
                    <div class="phase-meta-info">
                        <div><i class="fas fa-users"></i> ${phase.owners.join(', ')}</div>
                        <div><i class="fas fa-calendar"></i> ${phase.startDate || '未定'} 〜 ${phase.endDate || '未定'}</div>
                    </div>
                    <div class="milestone-list">
                        <h4>進捗チェックリスト</h4>
                        ${phase.milestones.map(milestone => {
                            const isCompleted = milestone.status === 'completed';
                            // 🚀 v15修正: 役割分担のため、 data-task-id と data-phase-id は削除 (クリックイベントを無効化)
                            return `
                            <div class="milestone-item ${isCompleted ? 'completed' : ''}">
                                <span>${milestone.text} (${milestone.assignee})</span>
                                ${getPriorityTag(milestone.priority)}
                            </div>
                        `}).join('')}
                    </div>
                    <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
                        <button class="btn btn-outline edit-phase-btn" data-id="${phase.id}">編集</button>
                        <button class="btn btn-outline-danger delete-phase-btn-list" data-id="${phase.id}">削除</button>
                    </div>
                `;
                phasesContainer.appendChild(phaseElement);

                // 2. ガントチャート
                if (phase.startDate && phase.endDate) {
                    const phaseStart = new Date(phase.startDate);
                    const phaseEnd = new Date(phase.endDate);
                    
                    const startOffset = (phaseStart - minDate) / (1000 * 60 * 60 * 24);
                    const duration = Math.max((phaseEnd - phaseStart) / (1000 * 60 * 60 * 24), 1);
                    
                    const left = (startOffset / totalDays) * 100;
                    const width = (duration / totalDays) * 100;
                    
                    const ganttRow = document.createElement('div');
                    ganttRow.className = 'gantt-row';
                    ganttRow.innerHTML = `
                        <div class="gantt-label">${phase.name}</div>
                        <div class="gantt-bar-container">
                            <div class="gantt-bar ${getStatusClass(phase.status)}" style="left: ${left}%; width: ${width}%;">
                                ${phase.name}
                            </div>
                        </div>
                    `;
                    ganttContainer.appendChild(ganttRow);
                }
            });
            
            setupPhaseEventListeners();
        }

        // フェーズカードのイベントリスナー (移動、編集、削除)
        function setupPhaseEventListeners() {
            document.querySelectorAll('.edit-phase-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    openPhaseModal(parseInt(this.getAttribute('data-id')));
                });
            });
            
            // 🚀 v14修正: 削除ボタンのクラス名変更と確認モーダルの追加
            document.querySelectorAll('.delete-phase-btn-list').forEach(btn => {
                btn.addEventListener('click', function() {
                    const phaseId = parseInt(this.getAttribute('data-id'));
                    const phase = state.phases.find(p => p.id === phaseId);
                    
                    showConfirm(`フェーズ「${phase.name}」を削除しますか？\n関連するタスクもすべて削除されます。`, () => {
                        state.phases = state.phases.filter(p => p.id !== phaseId);
                        renderResearchPlan();
                        renderResearchHome();
                        renderTaskManagement();
                        saveStateToStorage();
                    });
                });
            });
            
            document.querySelectorAll('.move-up-btn').forEach(btn => {
                btn.addEventListener('click', () => movePhaseUp(parseInt(btn.getAttribute('data-id'))));
            });
            
            document.querySelectorAll('.move-down-btn').forEach(btn => {
                btn.addEventListener('click', () => movePhaseDown(parseInt(btn.getAttribute('data-id'))));
            });
        }
        
        // フェーズを上に移動
        function movePhaseUp(phaseId) {
            const index = state.phases.findIndex(p => p.id === phaseId);
            if (index > 0) {
                const tempOrder = state.phases[index].order;
                state.phases[index].order = state.phases[index - 1].order;
                state.phases[index - 1].order = tempOrder;
                
                [state.phases[index], state.phases[index - 1]] = [state.phases[index - 1], state.phases[index]];
                
                renderResearchPlan();
                renderResearchHome();
                saveStateToStorage();
            }
        }

        // フェーズを下に移動
        function movePhaseDown(phaseId) {
            const index = state.phases.findIndex(p => p.id === phaseId);
            if (index < state.phases.length - 1) {
                const tempOrder = state.phases[index].order;
                state.phases[index].order = state.phases[index + 1].order;
                state.phases[index + 1].order = tempOrder;

                [state.phases[index], state.phases[index + 1]] = [state.phases[index + 1], state.phases[index]];
                
                renderResearchPlan();
                renderResearchHome();
                saveStateToStorage();
            }
        }

        // タスク管理ページ (カンバン) のレンダリング
        function renderTaskManagement() {
            const containers = {
                'not-started': document.getElementById('kanban-not-started'),
                'in-progress': document.getElementById('kanban-in-progress'),
                'completed': document.getElementById('kanban-completed')
            };
            
            Object.values(containers).forEach(container => container.innerHTML = '');

            const allTasks = [];
            state.phases.forEach(phase => {
                phase.milestones.forEach(milestone => {
                    allTasks.push({ ...milestone, phaseName: phase.name, phaseId: phase.id });
                });
            });

            const searchTerm = document.getElementById('task-search').value.toLowerCase();
            const priorityFilterValue = priorityFilter.value;
            
            const filteredTasks = allTasks.filter(task => {
                const matchesSearch = (task.text.toLowerCase().includes(searchTerm) || task.assignee.toLowerCase().includes(searchTerm));
                const matchesPriority = (!priorityFilterValue || task.priority === priorityFilterValue);
                
                return matchesSearch && matchesPriority;
            });

            filteredTasks.forEach(task => {
                const card = document.createElement('div');
                card.className = 'kanban-card';
                card.setAttribute('draggable', 'true');
                card.setAttribute('data-task-id', task.id);
                card.setAttribute('data-phase-id', task.phaseId); 
                card.innerHTML = `
                    <h4>${task.text}</h4>
                    <p><strong>担当:</strong> ${task.assignee}</p>
                    <p><strong>フェーズ:</strong> ${task.phaseName}</p>
                    ${getPriorityTag(task.priority)}
                `;
                
                if (containers[task.status]) {
                    containers[task.status].appendChild(card);
                }
            });
        }

        // カンバンボードのD&Dイベントリスナー設定
        function setupKanbanDragAndDrop() {
            let draggedItem = null;

            kanbanBoard.addEventListener('dragstart', (e) => {
                if (e.target.classList.contains('kanban-card')) {
                    draggedItem = e.target;
                    draggedItem.classList.add('dragging');
                    e.dataTransfer.setData('text/plain', draggedItem.dataset.taskId);
                    e.dataTransfer.effectAllowed = 'move';
                }
            });

            kanbanBoard.addEventListener('dragend', (e) => {
                if (draggedItem) {
                    draggedItem.classList.remove('dragging');
                    draggedItem = null;
                }
            });

            kanbanColumns.forEach(column => {
                column.addEventListener('dragover', (e) => {
                    e.preventDefault(); 
                    e.dataTransfer.dropEffect = 'move';
                    column.classList.add('drag-over');
                });

                column.addEventListener('dragleave', () => {
                    column.classList.remove('drag-over');
                });

                column.addEventListener('drop', (e) => {
                    e.preventDefault();
                    column.classList.remove('drag-over');
                    
                    if (!draggedItem) return;

                    const taskId = parseInt(e.dataTransfer.getData('text/plain'));
                    const newStatus = column.dataset.status;

                    let foundTask = null;
                    let sourcePhase = null;
                    for (const phase of state.phases) {
                        foundTask = phase.milestones.find(m => m.id === taskId);
                        if (foundTask) {
                            sourcePhase = phase;
                            break;
                        }
                    }

                    if (foundTask && foundTask.status !== newStatus) {
                        foundTask.status = newStatus;
                        updatePhaseStatus(sourcePhase);
                        saveStateToStorage();
                        renderTaskManagement(); 
                        renderResearchPlan();   
                        renderResearchHome();   
                    }
                });
            });
        }
    // -----------------------------------------------------------------
        // ブロック 4/5: 残りのレンダリング (辞書, メモ) / モーダル制御
        // -----------------------------------------------------------------

        // データ辞書ページのレンダリング (テーブル + カード)
        function renderDataDictionary() {
            const variablesTbody = document.getElementById('variables-tbody');
            const variablesCardContainer = document.getElementById('variables-card-container');
            variablesTbody.innerHTML = '';
            variablesCardContainer.innerHTML = '';
            
            const searchTerm = document.getElementById('variable-search').value.toLowerCase();
            const sourceFilter = document.getElementById('data-source-filter').value;
            const statusFilter = document.getElementById('status-filter').value;
            
            const filteredVariables = state.variables.filter(variable => {
                const matchesSearch = variable.name.toLowerCase().includes(searchTerm) || 
                                    variable.definition.toLowerCase().includes(searchTerm);
                const matchesSource = !sourceFilter || variable.source === sourceFilter;
                const matchesStatus = !statusFilter || getVariableStatus(variable) === statusFilter;
                
                return matchesSearch && matchesSource && matchesStatus;
            });

            filteredVariables.forEach(variable => {
                const statusTag = getVariableStatusTag(variable);
                const urlLink = variable.url ? `<a href="${variable.url}" target="_blank" rel="noopener noreferrer">リンク</a>` : '-';
                
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${variable.name}</td>
                    <td>${variable.definition}</td>
                    <td>${variable.calculation || '-'}</td>
                    <td>${variable.source}</td>
                    <td>${urlLink}</td>
                    <td>${statusTag}</td>
                    <td>
                        <button class="btn btn-outline edit-variable-btn" data-id="${variable.id}" style="padding: 0.3rem 0.6rem; font-size: 0.8rem;">編集</button>
                    </td>
                `;
                variablesTbody.appendChild(row);

                const card = document.createElement('div');
                card.className = 'data-card';
                card.innerHTML = `
                    <h4>${variable.name}</h4>
                    <p><strong>定義:</strong> ${variable.definition}</p>
                    <div class="data-card-meta">
                        <span><strong>ソース:</strong> ${variable.source}</span>
                        ${statusTag}
                    </div>
                    <p><strong>URL:</strong> ${urlLink}</p>
                    <div class="data-card-actions">
                        <button class="btn btn-outline edit-variable-btn" data-id="${variable.id}" style="padding: 0.3rem 0.6rem; font-size: 0.8rem;">編集</button>
                    </div>
                `;
                variablesCardContainer.appendChild(card);
            });
        }

        // 
        // --- 2ブロック目はここまで ---
        //
// 研究メモページ (テキストメモ) のレンダリング
        function renderResearchNotes() {
            const notesContainer = document.getElementById('notes-container');
            notesContainer.innerHTML = '';

            const searchTerm = noteSearch.value.toLowerCase();
            const tagFilter = noteTagFilter.value;

            const filteredNotes = state.notes.filter(note => {
                const matchesSearch = note.title.toLowerCase().includes(searchTerm) ||
                                    note.content.toLowerCase().includes(searchTerm);
                const matchesTag = !tagFilter || note.tags.includes(tagFilter);
                return matchesSearch && matchesTag;
            });
            
            filteredNotes.forEach(note => {
                const noteElement = document.createElement('div');
                noteElement.className = 'dashboard-card';
                noteElement.innerHTML = `
                    <div class="card-header">
                        <h4>${note.title}</h4>
                    </div>
                    <p>${note.content}</p>
                    <div style="margin-top: 1rem;">
                        ${note.tags.map(tag => `<span class="tag tag-low" style="margin-right: 0.5rem;">${tag}</span>`).join('')}
                    </div>
                    <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
                        <button class="btn btn-outline edit-note-btn" data-id="${note.id}">編集</button>
                        <button class="btn btn-outline-danger delete-note-btn" data-id="${note.id}">削除</button>
                    </div>
                `;
                notesContainer.appendChild(noteElement);
            });
        }

        // 研究メモページ (分析結果) のレンダリング
        function renderAnalysisResults() {
            const container = document.getElementById('analysis-results-container');
            container.innerHTML = '';

            const searchTerm = analysisSearch.value.toLowerCase();
            const tagFilter = analysisTagFilter.value;

            const filteredResults = state.analysisResults.filter(result => {
                const matchesSearch = result.title.toLowerCase().includes(searchTerm) ||
                                    result.content.toLowerCase().includes(searchTerm);
                const matchesTag = !tagFilter || result.tags.includes(tagFilter);
                return matchesSearch && matchesTag;
            });

            filteredResults.forEach(result => {
                const card = document.createElement('div');
                card.className = 'analysis-result-card';
                card.innerHTML = `
                    <h4>${result.title}</h4>
                    ${result.image ? `<img src="${result.image}" alt="${result.title}">` : ''}
                    <p>${result.content}</p>
                    <div class="tags-container">
                        ${result.tags.map(tag => `<span class="tag tag-medium">${tag}</span>`).join('')}
                    </div>
                    <div style="display: flex; gap: 0.5rem; margin-top: 1rem;">
                        <button class="btn btn-outline edit-analysis-btn" data-id="${result.id}">編集</button>
                        <button class="btn btn-outline-danger delete-analysis-btn" data-id="${result.id}">削除</button>
                    </div>
                `;
                container.appendChild(card);
            });
        }

        // フェーズのステータスを更新
        function updatePhaseStatus(phase) {
            const total = phase.milestones.length;
            if (total === 0) {
                phase.status = 'upcoming'; 
                return;
            }
            const completed = phase.milestones.filter(m => m.status === 'completed').length;
            const inProgress = phase.milestones.filter(m => m.status === 'in-progress').length;
            
            if (completed === total) phase.status = 'completed';
            else if (inProgress > 0 || completed > 0) phase.status = 'in-progress';
            else phase.status = 'upcoming';
        }

        // ステータス関連のヘルパー関数
        function getStatusIcon(status) {
            switch(status) {
                case 'completed': return '✅';
                case 'in-progress': return '⏳';
                case 'upcoming': return '📅';
                case 'delayed': return '⚠️';
                default: return '📅';
            }
        }
        function getStatusClass(status) {
            switch(status) {
                case 'completed': return 'status-completed';
                case 'in-progress': return 'status-in-progress';
                case 'upcoming': return 'status-upcoming';
                case 'delayed': return 'status-delayed';
                default: return 'status-upcoming';
            }
        }
        function getStatusText(status) {
            switch(status) {
                case 'completed': return '完了';
                case 'in-progress': return '進行中';
                case 'upcoming': return '予定';
                case 'delayed': return '遅延中';
                default: return '予定';
            }
        }

        // 担当者選択のドロップダウンを動的に生成するヘルパー
        function populateAssigneeOptions(selectElement, selectedAssignee = null) {
            selectElement.innerHTML = '';
            state.users.forEach(user => {
                const option = document.createElement('option');
                option.value = user;
                option.textContent = user;
                if (user === selectedAssignee) {
                    option.selected = true;
                }
                selectElement.appendChild(option);
            });
            if (selectedAssignee && !state.users.includes(selectedAssignee)) {
                const option = document.createElement('option');
                option.value = selectedAssignee;
                option.textContent = selectedAssignee + " (旧)";
                option.selected = true;
                selectElement.appendChild(option);
            }
        }

        // フェーズモーダルに進捗チェックリスト項目を追加
        function addMilestoneInput(text = '', assignee = state.currentUser || state.users[0]) {
            const milestonesContainer = document.getElementById('phase-milestones');
            const milestoneItem = document.createElement('div');
            milestoneItem.className = 'checklist-item';
            
            const assigneeSelect = document.createElement('select');
            assigneeSelect.className = 'form-control milestone-assignee';
            assigneeSelect.style.width = '120px';
            assigneeSelect.style.marginLeft = '0.5rem';
            populateAssigneeOptions(assigneeSelect, assignee); 

            milestoneItem.innerHTML = `
                <input type="text" class="form-control milestone-text" value="${text}" style="flex: 1;" placeholder="タスク名">
                ${assigneeSelect.outerHTML}
                <button type="button" class="btn btn-outline remove-milestone-item" style="margin-left: 0.5rem; padding: 0.5rem;">削除</button>
            `;
            milestonesContainer.appendChild(milestoneItem);
        }

        // タスクモーダルを開く
        function openTaskModal(taskId = null, phaseId = null) {
            taskForm.reset();
            const phaseSelect = document.getElementById('task-phase-select');
            const assigneeSelect = document.getElementById('task-assignee-select');
            const statusSelect = document.getElementById('task-status-select');
            const prioritySelect = document.getElementById('task-priority-select'); 
            const title = document.getElementById('task-modal-title');
            const deleteBtn = document.getElementById('delete-task-btn');
            
            phaseSelect.innerHTML = '';
            state.phases.forEach(phase => {
                const option = document.createElement('option');
                option.value = phase.id;
                option.textContent = phase.name;
                phaseSelect.appendChild(option);
            });

            populateAssigneeOptions(assigneeSelect, state.currentUser);

            if (taskId) {
                // --- 編集モード ---
                title.textContent = 'タスク編集';
                deleteBtn.style.display = 'inline-flex';
                
                let task = null;
                let taskPhase = null;
                for (const phase of state.phases) {
                    task = phase.milestones.find(m => m.id === taskId);
                    if (task) {
                        taskPhase = phase;
                        break;
                    }
                }
                
                if (task) {
                    document.getElementById('task-id').value = task.id;
                    document.getElementById('task-phase-id').value = taskPhase.id;
                    document.getElementById('task-text').value = task.text;
                    phaseSelect.value = taskPhase.id;
                    assigneeSelect.value = task.assignee;
                    statusSelect.value = task.status;
                    prioritySelect.value = task.priority || 'medium'; 
                }
            } else {
                // --- 新規追加モード ---
                title.textContent = 'タスク追加';
                deleteBtn.style.display = 'none';
                document.getElementById('task-id').value = '';
                document.getElementById('task-phase-id').value = ''; 
                if (phaseId) {
                    phaseSelect.value = phaseId;
                } else if (state.phases.length > 0) {
                    phaseSelect.value = state.phases[0].id;
                }
                statusSelect.value = 'not-started';
                prioritySelect.value = 'medium'; 
            }
            
            openModal(taskModal);
        }


        // フェーズモーダルを開く
        function openPhaseModal(phaseId = null) {
            const modal = document.getElementById('phase-modal');
            const form = document.getElementById('phase-form');
            const milestonesContainer = document.getElementById('phase-milestones');
            const ownersContainer = document.getElementById('phase-owners-container');
            const deleteBtn = document.getElementById('delete-phase-btn'); // 🚀 v14追加
            
            form.reset();
            milestonesContainer.innerHTML = '';
            ownersContainer.innerHTML = '';

            state.users.forEach(user => {
                const option = document.createElement('label');
                option.className = 'multiselect-option';
                option.innerHTML = `
                    <input type="checkbox" name="phase-owners" value="${user}"> ${user}
                `;
                ownersContainer.appendChild(option);
            });

            if (phaseId) {
                // --- 編集モード ---
                document.getElementById('phase-modal-title').textContent = 'フェーズ編集';
                deleteBtn.style.display = 'inline-flex'; // 🚀 v14追加
                
                const phase = state.phases.find(p => p.id === phaseId);
                
                document.getElementById('phase-id').value = phase.id;
                document.getElementById('phase-name').value = phase.name;
                document.getElementById('phase-description').value = phase.description;
                document.getElementById('phase-start').value = phase.startDate || '';
                document.getElementById('phase-end').value = phase.endDate || '';
                
                document.querySelectorAll('input[name="phase-owners"]').forEach(checkbox => {
                    checkbox.checked = phase.owners.includes(checkbox.value);
                });
                
                phase.milestones.forEach(milestone => {
                    addMilestoneInput(milestone.text, milestone.assignee);
                });
            } else {
                // --- 新規追加モード ---
                document.getElementById('phase-modal-title').textContent = 'フェーズ追加';
                deleteBtn.style.display = 'none'; // 🚀 v14追加
                document.getElementById('phase-id').value = '';
                document.getElementById('phase-start').value = new Date().toISOString().split('T')[0];
                
                const defaultOwnerCheckbox = document.querySelector(`input[name="phase-owners"][value="${state.currentUser}"]`);
                if (defaultOwnerCheckbox) {
                    defaultOwnerCheckbox.checked = true;
                }
            }
            openModal(modal);
        }

        // 変数モーダルを開く
        function openVariableModal(variableId = null) {
            const modal = document.getElementById('variable-modal');
            const form = document.getElementById('variable-form');
            const deleteBtn = document.getElementById('delete-variable-btn'); // 🚀 v14追加
            
            if (variableId) {
                document.getElementById('variable-modal-title').textContent = '変数編集';
                deleteBtn.style.display = 'inline-flex'; // 🚀 v14追加
                
                const variable = state.variables.find(v => v.id === variableId);
                document.getElementById('variable-id').value = variable.id;
                document.getElementById('variable-name').value = variable.name;
                document.getElementById('variable-definition').value = variable.definition;
                document.getElementById('variable-calculation').value = variable.calculation || '';
                document.getElementById('variable-source').value = variable.source;
                document.getElementById('variable-url').value = variable.url || '';
            } else {
                document.getElementById('variable-modal-title').textContent = '変数追加';
                deleteBtn.style.display = 'none'; // 🚀 v14追加
                form.reset();
                document.getElementById('variable-id').value = '';
            }
            openModal(modal);
        }

        // 研究メモモーダルを開く
        function openNoteModal(noteId = null) {
            const modal = document.getElementById('note-modal');
            const form = document.getElementById('note-form');
            const deleteBtn = document.getElementById('delete-note-btn'); // 🚀 v14追加
            
            if (noteId) {
                document.getElementById('note-modal-title').textContent = '研究メモ編集';
                deleteBtn.style.display = 'inline-flex'; // 🚀 v14追加
                
                const note = state.notes.find(n => n.id === noteId);
                document.getElementById('note-id').value = note.id;
                document.getElementById('note-title').value = note.title;
                document.getElementById('note-content').value = note.content;
                document.getElementById('note-tags').value = note.tags.join(', ');
            } else {
                document.getElementById('note-modal-title').textContent = '研究メモ追加';
                deleteBtn.style.display = 'none'; // 🚀 v14追加
                form.reset();
                document.getElementById('note-id').value = '';
            }
            openModal(modal);
        }

        // 分析結果モーダルを開く
        function openAnalysisModal(resultId = null) {
            const modal = document.getElementById('analysis-modal');
            const form = document.getElementById('analysis-form');
            const preview = document.getElementById('analysis-image-preview');
            const deleteBtn = document.getElementById('delete-analysis-btn'); // 🚀 v14追加
            
            if (resultId) {
                document.getElementById('analysis-modal-title').textContent = '分析結果編集';
                deleteBtn.style.display = 'inline-flex'; // 🚀 v14追加
                
                const result = state.analysisResults.find(r => r.id === resultId);
                document.getElementById('analysis-id').value = result.id;
                document.getElementById('analysis-title').value = result.title;
                document.getElementById('analysis-content').value = result.content;
                document.getElementById('analysis-tags').value = result.tags.join(', ');
                if (result.image) {
                    preview.src = result.image;
                    preview.style.display = 'block';
                } else {
                    preview.style.display = 'none';
                    preview.src = ''; 
                }
            } else {
                document.getElementById('analysis-modal-title').textContent = '分析結果追加';
                deleteBtn.style.display = 'none'; // 🚀 v14追加
                form.reset();
                document.getElementById('analysis-id').value = '';
                preview.style.display = 'none';
                preview.src = ''; 
                document.getElementById('analysis-image').value = ''; 
            }
            openModal(modal);
        }

        
        // 詳細モーダル用ヘルパー: フェーズ進捗計算
        function calculatePhaseProgress(phase) {
            const total = phase.milestones.length;
            if (total === 0) return 0;
            const completed = phase.milestones.filter(m => m.status === 'completed').length;
            return Math.round((completed / total) * 100);
        }

        // 詳細モーダル用ヘルパー: 担当者別完了タスク数
        function countCompletedTasks(assignee) {
            let count = 0;
            state.phases.forEach(phase => {
                phase.milestones.forEach(milestone => {
                    if (milestone.assignee === assignee && milestone.status === 'completed') {
                        count++;
                    }
                });
            });
            return count;
        }

        // 詳細情報モーダルを開く (ホーム画面のカードクリック)
        function openDetailModal(detailType) {
            const modal = document.getElementById('detail-modal');
            const title = document.getElementById('detail-modal-title');
            const content = document.getElementById('detail-modal-content');
            
            const counts = countVariableStatuses(); 
            
            switch(detailType) {
                case 'progress':
                    title.textContent = '全体進捗の詳細';
                    content.innerHTML = `
                        <div class="detail-section">
                            <h3>フェーズ別進捗</h3>
                            ${state.phases.map(phase => {
                                const progress = calculatePhaseProgress(phase); 
                                return `
                                <div style="margin-bottom: 1rem;">
                                    <div style="display: flex; justify-content: space-between;">
                                        <span>${phase.name}</span>
                                        <span>${progress}%</span>
                                    </div>
                                    <div class="progress-bar">
                                        <div class="progress-fill progress-primary" style="width: ${progress}%"></div>
                                    </div>
                                </div>
                                `}).join('')}
                        </div>
                    `;
                    break;
                    
                case 'tasks':
                    title.textContent = 'アクティブタスクの詳細';
                    let activeTasksList = [];
                    state.phases.forEach(phase => {
                        phase.milestones.forEach(milestone => {
                            if (milestone.status !== 'completed') {
                                activeTasksList.push(milestone);
                            }
                        });
                    });
                    
                    content.innerHTML = `
                        <div class="detail-section">
                            <h3>未完了タスク (${activeTasksList.length}件)</h3>
                            <ul style="list-style: none; padding-left: 0;">
                                ${activeTasksList.map(task => `
                                    <li style="background: #f8f9fa; padding: 0.5rem; border-radius: 4px; margin-bottom: 0.5rem;">
                                        <strong>${task.text}</strong> (担当: ${task.assignee})
                                        ${getPriorityTag(task.priority)}
                                        <span class="tag ${task.status === 'in-progress' ? 'tag-medium' : 'tag-high'}" style="float: right;">
                                            ${task.status === 'in-progress' ? '進行中' : '未着手'}
                                        </span>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>
                    `;
                    break;
                    
                case 'variables':
                    title.textContent = 'データ変数の詳細';
                    content.innerHTML = `
                        <div class="detail-section">
                            <h3>変数ステータス概要</h3>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                                <div class="dashboard-card">
                                    <h4>完成</h4>
                                    <p style="font-size: 2rem; color: var(--success);">${counts.complete}</p>
                                    <p>全ての必須情報が入力済み</p>
                                </div>
                                <div class="dashboard-card">
                                    <h4>ほぼ完成</h4>
                                    <p style="font-size: 2rem; color: var(--warning);">${counts.partial}</p>
                                    <p>基本情報のみ入力済み</p>
                                </div>
                                <div class="dashboard-card">
                                    <h4>情報不足</h4>
                                    <p style="font-size: 2rem; color: var(--accent);">${counts.incomplete}</p>
                                    <p>必須情報が不足</p>
                                </div>
                            </div>
                        </div>
                        <div class="detail-section">
                            <h3>情報不足の変数</h3>
                            <ul style="list-style: none; padding-left: 0;">
                                ${state.variables.filter(v => getVariableStatus(v) === 'incomplete').map(v => `
                                    <li style="padding: 0.3rem 0;">${v.name} - ${v.definition}</li>
                                `).join('')}
                            </ul>
                        </div>
                    `;
                    break;
                    
                case 'collaborators':
                    title.textContent = '共同編集者の詳細';
                    const collaborators = state.users; 
                    
                    content.innerHTML = `
                        <div class="detail-section">
                            <h3>メンバー別タスク状況</h3>
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem;">
                                ${collaborators.map(name => {
                                    const allTasks = state.phases.flatMap(p => p.milestones);
                                    const totalTasks = allTasks.filter(m => m.assignee === name).length;
                                    const completedTasks = allTasks.filter(m => m.assignee === name && m.status === 'completed').length;
                                    const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

                                    return `
                                    <div class="dashboard-card">
                                        <h4>${name}</h4>
                                        <p style="font-size: 1.2rem;">${completedTasks} / ${totalTasks} 件完了</p>
                                        <div class="progress-bar" style="margin-top: 0.5rem;">
                                            <div class="progress-fill progress-secondary" style="width: ${progress}%"></div>
                                        </div>
                                    </div>
                                    `
                                }).join('')}
                            </div>
                        </div>
                    `;
                    break;
                
                default:
                    title.textContent = '詳細情報';
                    content.innerHTML = '<p>詳細情報を読み込めませんでした。</p>';
            }
            
            openModal(modal);
        }
    
    // -----------------------------------------------------------------
        // ブロック 5/5: イベントリスナーとフォーム送信処理、HTMLの終了
        // -----------------------------------------------------------------

        // イベントリスナーの設定
        function setupEventListeners() {
            // ナビゲーション
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    navigateToPage(this.getAttribute('data-page'));
                });
            });
            
            menuToggles.forEach(btn => {
                btn.addEventListener('click', toggleSidebar);
            });
            sidebarOverlay.addEventListener('click', toggleSidebar);

            // 🚀 v15修正: クイックアクション (キーボードサポート追加)
            document.querySelectorAll('.quick-action-card').forEach(card => {
                const action = () => navigateToPage(card.getAttribute('data-page'));
                card.addEventListener('click', action);
                card.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        action();
                    }
                });
            });
            
            // 🚀 v15修正: ホーム: 詳細カード (キーボードサポート追加)
            document.querySelectorAll('.clickable-card').forEach(card => {
                const action = () => openDetailModal(card.getAttribute('data-detail'));
                card.addEventListener('click', action);
                card.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        action();
                    }
                });
            });
            
            document.getElementById('view-plan-btn').addEventListener('click', () => navigateToPage('research-plan'));
            
            // モーダルを閉じる
            document.querySelectorAll('.js-modal-close').forEach(close => {
                close.addEventListener('click', () => closeModal(close.closest('.modal')));
            });
            window.addEventListener('click', (e) => {
                modals.forEach(modal => e.target === modal && closeModal(modal));
            });

            // 🚀 v14追加: アラート/確認モーダルのボタン
            alertModalOk.addEventListener('click', () => closeModal(alertModal));
            confirmModalCancel.addEventListener('click', () => closeModal(confirmModal));
            confirmModalOk.addEventListener('click', () => {
                if (confirmCallback) {
                    confirmCallback(); // 保存されていた削除処理などを実行
                }
                closeModal(confirmModal);
                confirmCallback = null; // コールバックをリセット
            });

            // モーダルのキーボード操作 (Esc, Tabトラップ)
            window.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && currentOpenModal) {
                    closeModal(currentOpenModal);
                }

                if (e.key === 'Tab' && currentOpenModal) {
                    const focusableElements = currentOpenModal.querySelectorAll(
                        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                    );
                    const firstFocusableElement = focusableElements[0];
                    const lastFocusableElement = focusableElements[focusableElements.length - 1];

                    if (e.shiftKey) {
                        if (document.activeElement === firstFocusableElement) {
                            lastFocusableElement.focus();
                            e.preventDefault();
                        }
                    } else {
                        if (document.activeElement === lastFocusableElement) {
                            firstFocusableElement.focus();
                            e.preventDefault();
                        }
                    }
                }
            });
            
            // 認証タブ
            authTabs.forEach(tab => {
                tab.addEventListener('click', () => switchAuthTab(tab.getAttribute('data-tab')));
            });
            
            // ログイン/登録フォーム
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                login(
                    document.getElementById('login-username').value,
                    document.getElementById('login-group').value,
                    document.getElementById('login-password').value
                );
            });
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const pass = document.getElementById('register-password').value;
                if (pass !== document.getElementById('register-password-confirm').value) {
                    // 🚀 v14修正: エラーメッセージ表示
                    registerError.textContent = 'パスワードが一致しません。';
                    registerError.style.display = 'block';
                    return;
                }
                register(
                    document.getElementById('register-username').value,
                    document.getElementById('register-group').value,
                    pass
                );
            });
            
            // 各種追加ボタン
            document.getElementById('add-phase-btn-plan').addEventListener('click', () => openPhaseModal());
            document.getElementById('add-variable-btn').addEventListener('click', () => openVariableModal());
            document.getElementById('add-note-btn').addEventListener('click', () => openNoteModal());
            document.getElementById('add-analysis-btn').addEventListener('click', () => openAnalysisModal());
            addTaskBtn.addEventListener('click', () => openTaskModal());
            
            // 研究メモタブ
            document.querySelectorAll('.page-tab').forEach(tab => {
                tab.addEventListener('click', function() {
                    const tabName = this.getAttribute('data-tab');
                    document.querySelectorAll('.page-tab').forEach(t => t.classList.remove('active'));
                    this.classList.add('active');
                    
                    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
                    document.getElementById(tabName).classList.add('active');
                });
            });

            // 🚀 v15修正: 「研究計画」ページのタスククリックイベントを削除
            // (v14にあった research-phases へのクリックリスナーを削除)

            // タスク管理ページ - カードクリックで編集モーダル
            kanbanBoard.addEventListener('click', (e) => {
                const card = e.target.closest('.kanban-card');
                if (card) {
                    const taskId = parseInt(card.dataset.taskId);
                    const phaseId = parseInt(card.dataset.phaseId);
                    openTaskModal(taskId, phaseId);
                }
            });

            // カンバン D&D 機能の有効化
            setupKanbanDragAndDrop();

            // フェーズモーダル：タスク追加
            document.getElementById('add-milestone-item').addEventListener('click', () => addMilestoneInput());
            
            // ---------------------------------
            // フォーム送信処理
            // ---------------------------------

            // フェーズフォーム送信
            document.getElementById('phase-form').addEventListener('submit', function(e) {
                e.preventDefault();
                const phaseId = document.getElementById('phase-id').value;
                
                const owners = Array.from(document.querySelectorAll('#phase-owners-container input[name="phase-owners"]:checked')).map(cb => cb.value);
                
                const milestoneItems = Array.from(document.querySelectorAll('#phase-milestones .checklist-item')).map((item, index) => {
                    const text = item.querySelector('.milestone-text').value.trim();
                    const assignee = item.querySelector('.milestone-assignee').value;
                    
                    let existingMilestone = null;
                    if (phaseId) {
                        const phase = state.phases.find(p => p.id === parseInt(phaseId));
                        if(phase) existingMilestone = phase.milestones[index];
                    }

                    return {
                        id: existingMilestone?.id || Date.now() + index,
                        text: text,
                        assignee: assignee,
                        status: existingMilestone?.status || 'not-started',
                        priority: existingMilestone?.priority || 'medium'
                    };
                }).filter(m => m.text); 
                
                const phaseData = {
                    name: document.getElementById('phase-name').value,
                    description: document.getElementById('phase-description').value,
                    startDate: document.getElementById('phase-start').value || null,
                    endDate: document.getElementById('phase-end').value || null,
                    owners: owners,
                    milestones: milestoneItems
                };
                
                if (phaseId) {
                    const phase = state.phases.find(p => p.id === parseInt(phaseId));
                    Object.assign(phase, phaseData);
                    updatePhaseStatus(phase); 
                } else {
                    const maxOrder = state.phases.reduce((max, p) => Math.max(max, p.order), 0);
                    const newPhase = {
                        ...phaseData,
                        id: Date.now(),
                        status: 'upcoming',
                        order: maxOrder + 1
                    };
                    updatePhaseStatus(newPhase); 
                    state.phases.push(newPhase);
                }
                
                renderResearchPlan();
                renderResearchHome();
                renderTaskManagement();
                saveStateToStorage();
                closeModal(document.getElementById('phase-modal'));
            });
            
            // 🚀 v14追加: フェーズ削除ボタン (モーダル内)
            document.getElementById('delete-phase-btn').addEventListener('click', function() {
                const phaseId = parseInt(document.getElementById('phase-id').value);
                if (!phaseId) return;
                
                const phase = state.phases.find(p => p.id === phaseId);
                
                showConfirm(`フェーズ「${phase.name}」を削除しますか？\n関連するタスクもすべて削除されます。`, () => {
                    state.phases = state.phases.filter(p => p.id !== phaseId);
                    renderResearchPlan();
                    renderResearchHome();
                    renderTaskManagement();
                    saveStateToStorage();
                    closeModal(document.getElementById('phase-modal'));
                });
            });


            // タスクフォーム送信
            taskForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const taskId = parseInt(document.getElementById('task-id').value);
                const taskText = document.getElementById('task-text').value;
                const newPhaseId = parseInt(document.getElementById('task-phase-select').value);
                const assignee = document.getElementById('task-assignee-select').value;
                const status = document.getElementById('task-status-select').value;
                const priority = document.getElementById('task-priority-select').value; 

                if (taskId) {
                    const oldPhaseId = parseInt(document.getElementById('task-phase-id').value);
                    const oldPhase = state.phases.find(p => p.id === oldPhaseId);
                    
                    if (oldPhaseId === newPhaseId) {
                        const task = oldPhase.milestones.find(m => m.id === taskId);
                        task.text = taskText;
                        task.assignee = assignee;
                        task.status = status;
                        task.priority = priority; 
                        updatePhaseStatus(oldPhase);
                    } else {
                        const taskIndex = oldPhase.milestones.findIndex(m => m.id === taskId);
                        const [task] = oldPhase.milestones.splice(taskIndex, 1);
                        task.text = taskText;
                        task.assignee = assignee;
                        task.status = status;
                        task.priority = priority; 
                        const newPhase = state.phases.find(p => p.id === newPhaseId);
                        newPhase.milestones.push(task);
                        updatePhaseStatus(oldPhase);
                        updatePhaseStatus(newPhase);
                    }
                } else {
                    const newPhase = state.phases.find(p => p.id === newPhaseId);
                    const newTask = {
                        id: Date.now(),
                        text: taskText,
                        assignee: assignee,
                        status: status,
                        priority: priority 
                    };
                    newPhase.milestones.push(newTask);
                    updatePhaseStatus(newPhase); 
                }

                saveStateToStorage();
                renderTaskManagement();
                renderResearchPlan();
                renderResearchHome();
                closeModal(taskModal);
            });
            
            // タスク削除ボタン (タスクモーダル内)
            document.getElementById('delete-task-btn').addEventListener('click', function() {
                const taskId = parseInt(document.getElementById('task-id').value);
                if (!taskId) return;
                
                let taskText = document.getElementById('task-text').value;

                // 🚀 v14修正: 確認モーダルを使用
                showConfirm(`タスク「${taskText}」を削除しますか？`, () => {
                    let phaseFound = null;
                    for (const phase of state.phases) {
                        const taskIndex = phase.milestones.findIndex(m => m.id === taskId);
                        if (taskIndex > -1) {
                            phase.milestones.splice(taskIndex, 1);
                            phaseFound = phase;
                            break;
                        }
                    }
                    
                    if (phaseFound) {
                        updatePhaseStatus(phaseFound); 
                        saveStateToStorage();
                        renderTaskManagement();
                        renderResearchPlan();
                        renderResearchHome();
                        closeModal(taskModal);
                    }
                });
            });


            // 変数フォーム送信
            document.getElementById('variable-form').addEventListener('submit', function(e) {
                e.preventDefault();
                const variableId = document.getElementById('variable-id').value;
                const variableData = {
                    name: document.getElementById('variable-name').value,
                    definition: document.getElementById('variable-definition').value,
                    calculation: document.getElementById('variable-calculation').value,
                    source: document.getElementById('variable-source').value,
                    url: document.getElementById('variable-url').value
                };
                
                if (variableId) {
                    const variable = state.variables.find(v => v.id === parseInt(variableId));
                    Object.assign(variable, variableData);
                } else {
                    state.variables.push({ ...variableData, id: Date.now() });
                }
                
                renderDataDictionary();
                updateVariableStatusDisplay(); 
                renderResearchHome();
                saveStateToStorage();
                closeModal(document.getElementById('variable-modal'));
            });

            // 🚀 v14追加: 変数削除ボタン
            document.getElementById('delete-variable-btn').addEventListener('click', function() {
                const variableId = parseInt(document.getElementById('variable-id').value);
                if (!variableId) return;
                const variable = state.variables.find(v => v.id === variableId);

                showConfirm(`変数「${variable.name}」を削除しますか？`, () => {
                    state.variables = state.variables.filter(v => v.id !== variableId);
                    renderDataDictionary();
                    updateVariableStatusDisplay();
                    renderResearchHome();
                    saveStateToStorage();
                    closeModal(document.getElementById('variable-modal'));
                });
            });
            
            // 研究メモフォーム送信
            document.getElementById('note-form').addEventListener('submit', function(e) {
                e.preventDefault();
                const noteId = document.getElementById('note-id').value;
                const noteData = {
                    title: document.getElementById('note-title').value,
                    content: document.getElementById('note-content').value,
                    tags: document.getElementById('note-tags').value.split(',').map(t => t.trim()).filter(t => t)
                };

                if (noteId) {
                    const note = state.notes.find(n => n.id === parseInt(noteId));
                    Object.assign(note, noteData);
                } else {
                    state.notes.push({ ...noteData, id: Date.now(), createdAt: new Date().toISOString().split('T')[0] });
                }
                
                renderResearchNotes();
                saveStateToStorage();
                closeModal(document.getElementById('note-modal'));
            });

            // 🚀 v14追加: メモ削除ボタン
            document.getElementById('delete-note-btn').addEventListener('click', function() {
                const noteId = parseInt(document.getElementById('note-id').value);
                if (!noteId) return;
                const note = state.notes.find(n => n.id === noteId);

                showConfirm(`メモ「${note.title}」を削除しますか？`, () => {
                    state.notes = state.notes.filter(n => n.id !== noteId);
                    renderResearchNotes();
                    saveStateToStorage();
                    closeModal(document.getElementById('note-modal'));
                });
            });

            // 分析結果フォーム送信
            document.getElementById('analysis-form').addEventListener('submit', function(e) {
                e.preventDefault();
                const analysisId = document.getElementById('analysis-id').value;
                const imageFile = document.getElementById('analysis-image').files[0];
                const previewSrc = document.getElementById('analysis-image-preview').src;

                const analysisData = {
                    title: document.getElementById('analysis-title').value,
                    content: document.getElementById('analysis-content').value,
                    tags: document.getElementById('analysis-tags').value.split(',').map(t => t.trim()).filter(t => t)
                };

                const saveAnalysis = (imageData) => {
                    if (analysisId) {
                        const result = state.analysisResults.find(r => r.id === parseInt(analysisId));
                        Object.assign(result, analysisData);
                        if (imageData !== undefined) { 
                            result.image = imageData;
                        }
                    } else {
                        state.analysisResults.push({ ...analysisData, id: Date.now(), createdAt: new Date().toISOString().split('T')[0], image: imageData });
                    }
                    renderAnalysisResults();
                    saveStateToStorage();
                    closeModal(document.getElementById('analysis-modal'));
                };

                if (imageFile) {
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        saveAnalysis(event.target.result); 
                    };
                    reader.readAsDataURL(imageFile);
                } else {
                    if (analysisId) {
                        const existingImage = (previewSrc.startsWith('data:')) ? previewSrc : null;
                        saveAnalysis(existingImage);
                    } else {
                        saveAnalysis(null);
                    }
                }
            });

            // 🚀 v14追加: 分析結果削除ボタン
            document.getElementById('delete-analysis-btn').addEventListener('click', function() {
                const analysisId = parseInt(document.getElementById('analysis-id').value);
                if (!analysisId) return;
                const result = state.analysisResults.find(r => r.id === analysisId);

                showConfirm(`分析結果「${result.title}」を削除しますか？`, () => {
                    state.analysisResults = state.analysisResults.filter(r => r.id !== analysisId);
                    renderAnalysisResults();
                    saveStateToStorage();
                    closeModal(document.getElementById('analysis-modal'));
                });
            });


            // 分析結果モーダル：画像プレビュー
            document.getElementById('analysis-image').addEventListener('change', function(e) {
                const preview = document.getElementById('analysis-image-preview');
                if (e.target.files && e.target.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(event) {
                        preview.src = event.target.result;
                        preview.style.display = 'block';
                    }
                    reader.readAsDataURL(e.target.files[0]);
                } else {
                    preview.src = ''; 
                    preview.style.display = 'none';
                }
            });
            
            // 動的イベント委任 (v14ではモーダル内の削除ボタンは個別に設定)
            document.addEventListener('click', function(e) {
                // 研究メモの動的ボタン (編集/削除)
                const noteCard = e.target.closest('#notes-container .dashboard-card');
                if (noteCard) {
                    if (e.target.classList.contains('edit-note-btn')) {
                        openNoteModal(parseInt(e.target.dataset.id));
                    }
                    // 🚀 v14修正: リストからの削除も確認モーダルを経由
                    if (e.target.classList.contains('delete-note-btn')) {
                        const noteId = parseInt(e.target.dataset.id);
                        const note = state.notes.find(n => n.id === noteId);
                        showConfirm(`メモ「${note.title}」を削除しますか？`, () => {
                            state.notes = state.notes.filter(n => n.id !== noteId);
                            renderResearchNotes();
                            saveStateToStorage();
                        });
                    }
                }

                // 分析結果の動的ボタン (編集/削除)
                const analysisCard = e.target.closest('#analysis-results-container .analysis-result-card');
                if (analysisCard) {
                    if (e.target.classList.contains('edit-analysis-btn')) {
                        openAnalysisModal(parseInt(e.target.dataset.id));
                    }
                    // 🚀 v14修正: リストからの削除も確認モーダルを経由
                    if (e.target.classList.contains('delete-analysis-btn')) {
                        const resultId = parseInt(e.target.dataset.id);
                        const result = state.analysisResults.find(r => r.id === resultId);
                        showConfirm(`分析結果「${result.title}」を削除しますか？`, () => {
                            state.analysisResults = state.analysisResults.filter(r => r.id !== resultId);
                            renderAnalysisResults();
                            saveStateToStorage();
                        });
                    }
                }
                
                // データ辞書の動的ボタン (編集)
                const tableRow = e.target.closest('#variables-tbody tr');
                if (tableRow && e.target.classList.contains('edit-variable-btn')) {
                    openVariableModal(parseInt(e.target.dataset.id));
                }
                const dataCard = e.target.closest('.data-card-container .data-card');
                if (dataCard && e.target.classList.contains('edit-variable-btn')) {
                    openVariableModal(parseInt(e.target.dataset.id));
                }
            });

            // フィルターイベント
            document.getElementById('variable-search').addEventListener('input', renderDataDictionary);
            document.getElementById('data-source-filter').addEventListener('change', renderDataDictionary);
            document.getElementById('status-filter').addEventListener('change', renderDataDictionary);
            document.getElementById('task-search').addEventListener('input', renderTaskManagement);
            priorityFilter.addEventListener('change', renderTaskManagement);
            
            noteSearch.addEventListener('input', renderResearchNotes);
            noteTagFilter.addEventListener('change', renderResearchNotes);
            analysisSearch.addEventListener('input', renderAnalysisResults);
            analysisTagFilter.addEventListener('change', renderAnalysisResults);
            
            document.getElementById('toggle-completed-tasks').addEventListener('change', function() {
                document.getElementById('kanban-board').classList.toggle('completed-hidden', this.checked);
            });
        }

        // 初期化
        document.addEventListener('DOMContentLoaded', init);
