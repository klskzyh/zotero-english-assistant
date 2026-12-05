/**
 * 词频表里点一个词，就地看它的翻译。
 *
 * 与划词翻译共用同一条请求链路（`DeepSeekTranslate.service.translate`），
 * 区别只有一处：不带上下文，只把单词本身发过去，所以卡片里没有「在本句中的含义」。
 * 结果同时会进入「AI 翻译」区块的历史，两处看到的是同一份数据。
 */
(function () {
	var PANEL_ID = 'ea-wordfreq-lookup-panel';
	var MAX_WIDTH = '420px';

	/** 弹窗只建一次，之后复用，避免每点一次就往文档里塞一个节点 */
	function ensurePanel(doc) {
		var existing = doc.getElementById(PANEL_ID);
		if (existing) {
			return existing;
		}
		var panel = doc.createXULElement('panel');
		panel.id = PANEL_ID;
		panel.setAttribute('type', 'arrow');
		panel.setAttribute('orient', 'vertical');
		var wrapper = doc.createXULElement('vbox');
		wrapper.classList.add('ea-lookup');
		wrapper.style.maxWidth = MAX_WIDTH;
		panel.appendChild(wrapper);
		var root = doc.documentElement || doc.body;
		root.appendChild(panel);
		return panel;
	}

	function contentOf(doc, panel) {
		var wrapper = panel.firstChild;
		while (wrapper.firstChild) {
			wrapper.removeChild(wrapper.firstChild);
		}
		var box = doc.createElement('div');
		box.className = 'ea-lookup-body';
		wrapper.appendChild(box);
		return box;
	}

	function line(doc, box, text, cls) {
		var div = doc.createElement('div');
		div.className = cls || 'ea-lookup-line';
		div.textContent = text;
		box.appendChild(div);
		return div;
	}

	/** 卡片上的按钮：复制、收藏 / 移除收藏。删除留空，弹窗里的结果本来就是临时的 */
	function handlersFor(doc) {
		var D = DeepSeekTranslate;
		return {
			onCopy: function (text) {
				D.copyToClipboard(text);
			},
			onDelete: function () {},
			onCollect: function (entry, btn) {
				D.wordbook.add(entry).then(function (result) {
					if (result && result.entry) {
						btn.textContent = '移除收藏';
						if (btn.dataset) {
							btn.dataset.collected = '1';
						}
					}
				}).catch(function (e) {
					D.logError('收藏失败', e);
				});
			},
			onUncollect: function (entry, btn) {
				D.confirm(null, '移出单词本', '把「' + (entry.text || '') + '」移出单词本？')
					.then(function (ok) {
						if (!ok) {
							return null;
						}
						return D.wordbook.removeByKey(entry).then(function (removed) {
							if (removed) {
								btn.textContent = '收藏';
								if (btn.dataset) {
									btn.dataset.collected = '0';
								}
							}
						});
					}).catch(function (e) {
						D.logError('移除收藏失败', e);
					});
			},
			isCollected: function (entry) {
				return D.wordbook.isCollected(entry);
			},
		};
	}

	WordFreq.lookup = {
		/**
		 * @param {Element} anchor - 被点击的单词节点，弹窗贴着它出现
		 * @param {Object} attachment - 附件条目
		 * @param {string} word
		 */
		async open(anchor, attachment, word) {
			var D = (typeof DeepSeekTranslate !== 'undefined') ? DeepSeekTranslate : null;
			if (!D || !attachment) {
				return;
			}
			var doc = anchor.ownerDocument;
			var panel = ensurePanel(doc);
			var box = contentOf(doc, panel);

			var head = doc.createElement('div');
			head.className = 'ea-lookup-head';
			var title = doc.createElement('span');
			title.className = 'ea-lookup-word';
			title.textContent = word;
			head.appendChild(title);
			box.appendChild(head);
			line(doc, box, '正在翻译…', 'ea-lookup-hint');

			try {
				panel.openPopup(anchor, 'end_before', -8, 0, false, false);
			}
			catch (e) {
				WordFreq.logError('打开查词弹窗失败', e);
			}

			try {
				await D.wordbook.load();
			}
			catch (e) {
				WordFreq.logError('读入单词本失败', e);
			}

			var entry = null;
			try {
				entry = await D.service.translate({
					attachmentID: attachment.id,
					text: word,
				});
			}
			catch (e) {
				WordFreq.logError('查词失败', e);
			}

			// 弹窗可能已经被关掉或换了词，这时不再写内容
			if (!panel.parentNode) {
				return;
			}
			var fresh = contentOf(doc, panel);
			var head2 = doc.createElement('div');
			head2.className = 'ea-lookup-head';
			var title2 = doc.createElement('span');
			title2.className = 'ea-lookup-word';
			title2.textContent = word;
			head2.appendChild(title2);
			fresh.appendChild(head2);

			if (!entry) {
				line(doc, fresh, '没有拿到翻译结果，可能是上一次请求还没结束，稍后再点一次。',
					'ea-lookup-hint');
				return;
			}
			if (entry.error) {
				line(doc, fresh, entry.error, 'ea-lookup-error');
				return;
			}
			try {
				fresh.appendChild(D.render.entryCard(doc, entry, handlersFor(doc)));
			}
			catch (e) {
				WordFreq.logError('画翻译卡片失败', e);
				line(doc, fresh, '翻译结果画不出来，去「AI 翻译」区块看。', 'ea-lookup-hint');
			}
		},

		close(doc) {
			var panel = doc && doc.getElementById(PANEL_ID);
			if (panel) {
				try {
					panel.hidePopup();
				}
				catch (e) {
					// 没打开过就算了
				}
			}
		},
	};
})();
