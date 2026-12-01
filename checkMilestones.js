async function getServerMemberCount(guildId) {
	const data; 
    try {
        const response = await fetch(`https://discord.com/api/guilds/${guildId}/widget.json`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        data = await response.json();
        
        console.log(`Server Name: ${data.name}`);
        console.log(`Online/Total Members listed in widget:`, data.presence_count);
        // Note: The widget JSON provides online presence count directly, 
        // and a list of online members. 
    } catch (error) {
        console.error('Error fetching server widget:', error);
    }
	return data
}

async function loadJSON() {
  try {
    const response = await fetch('./milestones.json');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error loading JSON:', error);
  }
	return data
}

async function checkMilestone() {
	let i, j;
	let memberCount = await getServerMemberCount('1284741514768945205');
	let data = await loadJSON();
	let anouncementToMake = null;
	for (i = 0; i < data.milestones.length; i++) {
		let unachieved = true;
		for (j = 0; j < data.achieved.length; j++) {
			if (data.milestones[i] == data.achieved[j]) {
				unachieved = false;
			}
		}
		if (unachieved === true) {
			anouncementToMake = data.milestones[i];
		}
	}
	if (anouncementToMake) {
		//CONNECT TO DISCORD WEB HOOK AND SEND ANOUNCEMENT MESSAGE
	}
}
