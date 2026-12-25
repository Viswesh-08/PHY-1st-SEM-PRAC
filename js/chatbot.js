// Inbuilt Experiment-Aware Physics Lab Doubt-Clarifier Chatbot
import { answerStudentDoubt } from '../data/viva_kb.js';

export class LabChatbot {
  constructor(elements, getContext) {
    this.panel = elements.panel;
    this.toggleBtn = elements.toggleBtn;
    this.closeBtn = elements.closeBtn;
    this.messagesEl = elements.messagesEl;
    this.inputEl = elements.inputEl;
    this.sendBtn = elements.sendBtn;
    this.chipsEl = elements.chipsEl;
    this.expTagEl = elements.expTagEl;
    this.getContext = getContext;

    this.isOpen = false;
    this._bind();
    this.addBotMessage("Hello! I am your **PH23132 Physics Lab Assistant**. Select any bench in the classroom or ask me about **apparatus, procedure steps, formulas, least counts, live readings, or viva questions**!");
  }

  _bind() {
    this.toggleBtn.addEventListener('click', () => this.toggle());
    this.closeBtn.addEventListener('click', () => this.toggle(false));
    this.sendBtn.addEventListener('click', () => this._handleSend());
    this.inputEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this._handleSend();
    });
    this.chipsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-q]');
      if (!btn) return;
      this.ask(btn.dataset.q);
    });
  }

  toggle(force) {
    this.isOpen = typeof force === 'boolean' ? force : !this.isOpen;
    this.panel.classList.toggle('open', this.isOpen);
    if (this.isOpen) this.inputEl.focus();
  }

  setActiveExperiment(exp) {
    if (!exp) {
      this.expTagEl.textContent = 'Classroom Overview';
      return;
    }
    this.expTagEl.textContent = `Expt ${exp.id}: ${exp.shortTitle}`;
  }

  _handleSend() {
    const txt = this.inputEl.value.trim();
    if (!txt) return;
    this.inputEl.value = '';
    this.ask(txt);
  }

  ask(text) {
    this.addUserMessage(text);
    const { expId, liveReadings, finalResult } = this.getContext();
    const reply = answerStudentDoubt(text, expId || 1, liveReadings, finalResult);
    this.addBotMessage(reply);
  }

  addUserMessage(text) {
    const div = document.createElement('div');
    div.className = 'chat-msg user';
    div.textContent = text;
    this.messagesEl.appendChild(div);
    this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
  }

  addBotMessage(markdownText) {
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.innerHTML = this._format(markdownText);
    this.messagesEl.appendChild(div);
    this.messagesEl.scrollTop = this.messagesEl.scrollHeight;
  }

  _format(str) {
    const esc = str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    return esc
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\n/g, '<br>');
  }
}

