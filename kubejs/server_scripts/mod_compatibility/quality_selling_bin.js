// livestock quality stuff sells for double. the tooltip still shows the plain price
const SellingBinSellEvent = Java.loadClass('com.wdiscute.sellingbin.event.SellingBinSellEvent')

NativeEvents.onEvent(SellingBinSellEvent, event => {
	const data = event.getSoldStack().getCustomData()
	if (!data || data.getInt('livestockProductQuality') < 1) return
	event.setPrice(event.getPrice() * 2)
})
