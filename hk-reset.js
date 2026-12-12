await $stash.setSelectGroupPolicy('Streaming', 'Fastest')
$notification.post('节点已切回', '', 'Streaming 已切回 Fastest（东京/首尔）')
$done({})
