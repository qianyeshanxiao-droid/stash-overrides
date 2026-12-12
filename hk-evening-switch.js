const groups = ['Default Proxy','Streaming','Google','OpenAI','Claude','Microsoft','Steam']
const target = $argument
for (const g of groups) { await $stash.setSelectGroupPolicy(g, target) }
$notification.post('节点定时切换', '', '已切换到 ' + target)
$done({})
