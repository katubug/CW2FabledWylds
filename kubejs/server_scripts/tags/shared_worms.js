// worms work on both kinds of rod
ServerEvents.tags('item', event => {
	event.add('starcatcher:baits', 'pikafishing:angleworm')
	event.add('pikafishing:bait', '#starcatcher:worms')
	event.add('pikafishing:bait_lure_4', '#starcatcher:worms')
})
