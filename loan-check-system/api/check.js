// 這是您的核心商業邏輯，部署到 Vercel 後，使用者無法看到此檔案
const DECISION_TREE = {
    'START': {
        title: '基本門檻檢測',
        question: 'Q1：公司是否已完成「公司登記」或「商業登記」，且有統一編號？',
        options: [{ label: '是', nextId: 'Q2' }, { label: '否', nextId: 'FAIL_Q1' }]
    },
    'FAIL_Q1': {
        type: 'RESULT',
        status: 'DANGER',
        title: '🛑 無法送件',
        content: '企業貸款的首要條件是合法登記。您需要先完成設立登記並取得統一編號後，才能申請相關融資。'
    },
    // ... (為了節省篇幅，這裡請將您原本 HTML 中的 DECISION_TREE 內容完整複製貼上) ...
    // ... 請確保將原本 HTML 裡的所有節點都貼進來 ...
    'Q2': {
        title: '基本門檻檢測',
        question: 'Q2：負責人是否年滿 20 歲且具備完全行為能力？',
        options: [{ label: '是', nextId: 'Q3' }, { label: '否', nextId: 'FAIL_Q2' }]
    },
    'FAIL_Q2': {
        type: 'RESULT',
        status: 'DANGER',
        title: '🛑 無法送件',
        content: '根據現行法律，未成年人無法擔任貸款之負責人。'
    },
    'Q3': {
        title: '基本門檻檢測',
        question: 'Q3：負責人及配偶、公司本身，近半年是否有「退票」、「欠稅」或「強制停卡」紀錄？',
        options: [{ label: '否', nextId: 'BRANCH_SELECT' }, { label: '是', nextId: 'FAIL_Q3' }]
    },
    'FAIL_Q3': {
        type: 'RESULT',
        status: 'DANGER',
        title: '🛑 極難過件',
        content: '信用瑕疵是銀行的天條。建議您先找尋民間融資、租賃公司或改善信用紀錄。',
        tips: '優先處理欠稅與退票紀錄。'
    },
    'BRANCH_SELECT': {
        title: '分流審核',
        question: '請選擇您的企業類別：',
        options: [
            { label: '新創公司 (成立未滿 5~8 年)', nextId: 'Q4' },
            { label: '成熟企業 (成立滿 1 年以上)', nextId: 'Q8' },
            { label: '急需資金 / 銀行資格不符', nextId: 'Q12' }
        ]
    },
    'Q4': {
        title: 'PATH A：新創公司審核',
        question: 'Q4：負責人年齡是否在 18 ~ 45 歲之間？',
        options: [{ label: '是', nextId: 'Q5' }, { label: '否', nextId: 'Q8' }]
    },
    'Q5': {
        title: 'PATH A：新創公司審核',
        question: 'Q5：公司設立登記是否未滿 5 年（部分規定為 8 年內）？',
        options: [{ label: '是', nextId: 'Q6' }, { label: '否', nextId: 'Q8' }]
    },
    'Q6': {
        title: 'PATH A：新創公司審核',
        question: 'Q6：負責人是否已完成 20 小時政府認可的創業輔導課程？',
        options: [{ label: '是', nextId: 'Q7' }, { label: '否', nextId: 'FAIL_Q6' }]
    },
    'FAIL_Q6': {
        type: 'RESULT',
        status: 'WARNING',
        title: '🛑 暫停送件',
        content: '您必須先完成 20 小時的創業課程。',
        tips: '可至「中小企業網路大學校」進行線上學習。'
    },
    'Q7': {
        title: 'PATH A：新創公司審核',
        question: 'Q7：負責人出資額是否佔公司實收資本額 20% 以上？',
        options: [{ label: '是', nextId: 'SUCCESS_A' }, { label: '否', nextId: 'FAIL_Q7' }]
    },
    'FAIL_Q7': {
        type: 'RESULT',
        status: 'WARNING',
        title: '🛑 暫停送件',
        content: '股權結構不符合青創貸款規範。',
        tips: '負責人持股需佔 20% 以上。'
    },
    'SUCCESS_A': {
        type: 'RESULT',
        status: 'SUCCESS',
        title: '🎉 符合「青年創業貸款」資格！',
        content: '恭喜！您的條件符合政府青創貸款標準。',
        tips: '若貸款金額 100 萬以下，免寫計畫書。'
    },
    'Q8': {
        title: 'PATH B：成熟企業審核',
        question: 'Q8：公司成立時間是否滿 1 年？',
        options: [{ label: '是', nextId: 'Q9' }, { label: '否', nextId: 'FAIL_Q8' }]
    },
    'FAIL_Q8': {
        type: 'RESULT',
        status: 'WARNING',
        title: '⚠️ 難度較高',
        content: '銀行通常不借給未滿一年的成熟型公司。建議改走青創。'
    },
    'Q9': {
        title: 'PATH B：成熟企業審核',
        question: 'Q9：近一年報稅年營收（401表）是否達 100 萬元以上？',
        options: [{ label: '是', nextId: 'Q10' }, { label: '否', nextId: 'FAIL_Q9' }]
    },
    'FAIL_Q9': {
        type: 'RESULT',
        status: 'WARNING',
        title: '⚠️ 銀行意願低',
        content: '營收太低，主流銀行承作意願極低。'
    },
    'Q10': {
        title: 'PATH B：成熟企業審核',
        question: 'Q10：公司是否依規定開立發票並繳稅？',
        options: [{ label: '是', nextId: 'Q11' }, { label: '否', nextId: 'FAIL_Q10' }]
    },
    'FAIL_Q10': {
        type: 'RESULT',
        status: 'DANGER',
        title: '🛑 無法送件',
        content: '無營收證明（發票/報稅表），銀行無法進行審核。'
    },
    'Q11': {
        title: 'PATH B：成熟企業審核',
        question: 'Q11：實收資本額是否合理？（非 1~5 萬之極低資本額）',
        options: [{ label: '是', nextId: 'SUCCESS_B' }, { label: '否', nextId: 'FAIL_Q11' }]
    },
    'FAIL_Q11': {
        type: 'RESULT',
        status: 'WARNING',
        title: '⚠️ 建議先辦理增資',
        content: '資本額過低會嚴重限制核貸金額。'
    },
    'SUCCESS_B': {
        type: 'RESULT',
        status: 'SUCCESS',
        title: '🎉 符合「中小企業貸款」資格！',
        content: '您的企業條件穩定，適合向往來銀行申請營運週轉金。'
    },
    'Q12': {
        title: 'PATH C：替代方案',
        question: 'Q12：是否有「應收帳款」或「客戶支票」？',
        options: [{ label: '是', nextId: 'SUCCESS_C1' }, { label: '否', nextId: 'Q13' }]
    },
    'SUCCESS_C1': {
        type: 'RESULT',
        status: 'SUCCESS',
        title: '💡 適合「應收帳款貼現」',
        content: '若客戶信用優良，可透過貼現快速變現。撥款快但利率較高。'
    },
    'Q13': {
        title: 'PATH C：替代方案',
        question: 'Q13：是否有不動產（房/地）可提供抵押？',
        options: [{ label: '是', nextId: 'SUCCESS_C2' }, { label: '否', nextId: 'FAIL_C' }]
    },
    'SUCCESS_C2': {
        type: 'RESULT',
        status: 'SUCCESS',
        title: '💡 適合「企業擔保貸款」',
        content: '利用不動產抵押可大幅增加核貸機率。'
    },
    'FAIL_C': {
        type: 'RESULT',
        status: 'DANGER',
        title: '⚠️ 目前資質較難獲貸',
        content: '建議先從優化內部財務結構（增資）開始。'
    }
};

export default function handler(req, res) {
    const { currentId, optionIndex } = req.query;

    let nextNodeId = 'START';

    // 邏輯判斷：如果前端傳來了目前位置和選擇
    if (currentId && optionIndex !== undefined) {
        const currentNode = DECISION_TREE[currentId];
        if (currentNode && currentNode.options && currentNode.options[optionIndex]) {
            nextNodeId = currentNode.options[optionIndex].nextId;
        }
    } else if (currentId) {
        // 如果只有 ID 沒有選擇 (例如重新整理)，維持原狀
        nextNodeId = currentId;
    }

    const nextNode = DECISION_TREE[nextNodeId];

    if (!nextNode) {
        return res.status(404).json({ error: 'Node error' });
    }

    // 關鍵步驟：過濾資料 (Data Sanitization)
    // 我們只回傳顯示需要的資料，不回傳 nextId (路徑)
    const responseData = {
        id: nextNodeId, // 前端需要知道現在在哪，以便下次查詢
        type: nextNode.type || 'QUESTION',
        title: nextNode.title,
        question: nextNode.question,
        content: nextNode.content,
        status: nextNode.status,
        tips: nextNode.tips,
        options: nextNode.options ? nextNode.options.map(opt => ({ label: opt.label })) : [] 
    };

    res.status(200).json(responseData);
}

