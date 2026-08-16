/** Q pet overlay copy. */
/** Dictionary namespace owned by this plugin. */
export const NS = 'pet';
/** Speech lines per display mode; PetOverlay picks by speechSeed % count. */
export const SPEECH_COUNT = {
    resting: 6,
    thinking: 5,
    reading: 4,
    editing: 4,
    working: 4,
    replying: 4,
    celebrating: 4,
    troubled: 4,
};
const speech = {
    zh: {
        resting: ['我在这里等你。', '随时可以叫我哦~', '想好要做什么了吗？', '发会儿呆，看看风景。', '有新任务随时说！', '今天也要加油鸭！'],
        thinking: ['让我想想…', '嗯…有思路了！', '再给我一点时间。', '这个问题有点意思。', '思路理清一半了！'],
        reading: ['让我先看看这些资料。', '正在翻找信息…', '找到了一些线索。', '让我仔细读读。'],
        editing: ['敲敲敲，代码正在成型！', '我来修改这一处。', '调整一下，很快就好。', '改好了马上告诉你。'],
        working: ['正在认真处理呢！', '事情有点多，一个个来。', '忙活着，稍等一下~', '搞定一项，还有几项！'],
        replying: ['正在输出回复…', '马上就好，正在写给你~', '内容正在生成，稍等！', '快好了，这就写出来。'],
        celebrating: ['做完啦！谢谢你的耐心~', '搞定！漂亮！', '大功告成！', '完美收工！'],
        troubled: ['这里需要再看一眼。', '哎呀，出了点状况…', '让我找找哪里不对。', '有点棘手，再试试。'],
    },
    en: {
        resting: ['I will wait right here.', 'You can call me anytime~', 'What shall we do today?', 'Just daydreaming a little.', 'New tasks welcome anytime!', 'Go go go today!'],
        thinking: ['Let me think…', 'Hmm, I have an idea!', 'Give me a little more time.', 'This is an interesting one.', 'Half the picture is clear now!'],
        reading: ['Let me look through these notes first.', 'Looking through the files…', 'Found some leads.', 'Let me read this carefully.'],
        editing: ['Tap tap tap, the code is taking shape!', 'Let me fix this part.', 'Adjusting it, almost done.', 'Done editing, will tell you now.'],
        working: ['I am carefully working on it!', 'Quite a few things; one by one.', 'Busy here, hang on~', 'One done, a few to go!'],
        replying: ['Writing the reply…', 'Almost there, typing it out~', 'Generating the content, hang on!', 'Almost done, here it comes.'],
        celebrating: ['Finished! Thanks for waiting~', 'Done! Nice!', 'Mission accomplished!', 'Perfect wrap-up!'],
        troubled: ['This needs another look.', 'Oops, something came up…', 'Let me find what is wrong.', 'Tricky; let me try again.'],
    },
};
function speechDict(lang) {
    const dict = {};
    for (const mode of Object.keys(speech[lang])) {
        const lines = speech[lang][mode];
        lines.forEach((line, index) => {
            dict[`speech.${mode}.${index}`] = line;
        });
    }
    return dict;
}
/** Simplified Chinese dictionary. */
export const zh = {
    ...speechDict('zh'),
    'action.show': '显示 Q 宠物',
    'action.hide': '隐藏 Q 宠',
    'action.switchToFlash': '切换到 Flash Q',
    'action.switchToPro': '切换到 Pro Q',
    'character.flash': 'Flash Q',
    'character.pro': 'Pro Q',
    'status.celebrating': '任务完成啦',
    'status.editing': '正在写代码',
    'status.reading': '正在查阅资料',
    'status.replying': '正在回复',
    'status.resting': '等待下一项任务',
    'status.thinking': '正在思考',
    'status.troubled': '这一步遇到问题',
    'status.working': '正在处理任务',
};
/** English dictionary. */
export const en = {
    ...speechDict('en'),
    'action.show': 'Show Q pet',
    'action.hide': 'Hide Q pet',
    'action.switchToFlash': 'Switch to Flash Q',
    'action.switchToPro': 'Switch to Pro Q',
    'character.flash': 'Flash Q',
    'character.pro': 'Pro Q',
    'status.celebrating': 'Task completed',
    'status.editing': 'Writing code',
    'status.reading': 'Reading sources',
    'status.replying': 'Replying',
    'status.resting': 'Waiting for the next task',
    'status.thinking': 'Thinking',
    'status.troubled': 'This step needs attention',
    'status.working': 'Working on the task',
};
//# sourceMappingURL=locales.js.map