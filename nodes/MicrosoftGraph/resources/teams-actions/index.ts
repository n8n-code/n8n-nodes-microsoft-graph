import type { INodeProperties } from 'n8n-workflow';

export const teamsActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					]
				}
			},
			"options": [
				{
					"name": "Teams Team Channels Channel Members Add",
					"value": "Teams Team Channels Channel Members Add",
					"action": "Invoke action add",
					"description": "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/members/microsoft.graph.add"
						}
					}
				},
				{
					"name": "Teams Team Channels Channel Messages Chat Message Soft Delete",
					"value": "Teams Team Channels Channel Messages Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Teams Team Channels Channel Messages Chat Message Undo Soft Delete",
					"value": "Teams Team Channels Channel Messages Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Teams Team Channels Channel Messages Chat Message Replies Chat Message Soft Delete",
					"value": "Teams Team Channels Channel Messages Chat Message Replies Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Teams Team Channels Channel Messages Chat Message Replies Chat Message Undo Soft Delete",
					"value": "Teams Team Channels Channel Messages Chat Message Replies Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Teams Team Channels Channel Complete Migration",
					"value": "Teams Team Channels Channel Complete Migration",
					"action": "Invoke action completeMigration",
					"description": "Complete the message migration process by removing `migration mode` from a channel in a team. `Migration mode` is a special state that prevents certain operations, like sending messages and adding members, during the data migration process. After a **completeMigration** request is made, you cannot import additional messages into the team. You can add members to the team after the request returns a successful response.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/microsoft.graph.completeMigration"
						}
					}
				},
				{
					"name": "Teams Team Channels Channel Provision Email",
					"value": "Teams Team Channels Channel Provision Email",
					"action": "Invoke action provisionEmail",
					"description": "Provision an email address for a channel. Microsoft Teams doesn't automatically provision an email address for a **channel** by default. To have Teams provision an email address, you can call **provisionEmail**, or through the Teams user interface, select **Get email address**, which triggers Teams to generate an email address if it has not already provisioned one. To remove the email address of a **channel**, use the removeEmail method.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/microsoft.graph.provisionEmail"
						}
					}
				},
				{
					"name": "Teams Team Channels Channel Remove Email",
					"value": "Teams Team Channels Channel Remove Email",
					"action": "Invoke action removeEmail",
					"description": "Remove the email address of a channel. You can remove an email address only if it was provisioned using the provisionEmail method or through the Microsoft Teams client.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/channels/{{$parameter[\"channel-id\"]}}/microsoft.graph.removeEmail"
						}
					}
				},
				{
					"name": "Teams Team Installed Apps Teams App Installation Upgrade",
					"value": "Teams Team Installed Apps Teams App Installation Upgrade",
					"action": "Invoke action upgrade",
					"description": "Upgrade an app installation within a chat.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/installedApps/{{$parameter[\"teamsAppInstallation-id\"]}}/microsoft.graph.upgrade"
						}
					}
				},
				{
					"name": "Teams Team Members Add",
					"value": "Teams Team Members Add",
					"action": "Invoke action add",
					"description": "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/members/microsoft.graph.add"
						}
					}
				},
				{
					"name": "Teams Team Archive",
					"value": "Teams Team Archive",
					"action": "Invoke action archive",
					"description": "Archive the specified team. \nWhen a team is archived, users can no longer send or like messages on any channel in the team, edit the team's name, description, or other settings, or in general make most changes to the team.\nMembership changes to the team continue to be allowed. Archiving is an async operation. A team is archived once the async operation completes successfully, which may occur subsequent to a response from this API. To archive a team, the team and group must have an owner. To restore a team from its archived state, use the API to unarchive.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/microsoft.graph.archive"
						}
					}
				},
				{
					"name": "Teams Team Clone",
					"value": "Teams Team Clone",
					"action": "Invoke action clone",
					"description": "Create a copy of a team. This operation also creates a copy of the corresponding group.\nYou can specify which parts of the team to clone: When tabs are cloned, they are put into an unconfigured state \n-- they are displayed on the tab bar in Microsoft Teams, and the first time you open them, you'll go through the configuration screen. \n(If the person opening the tab does not have permission to configure apps, they will see a message explaining that the tab hasn't been configured.) Cloning is a long-running operation.\nAfter the POST clone returns, you need to GET the operation to see if it's 'running' or 'succeeded' or 'failed'. \nYou should continue to GET until the status is not 'running'. \nThe recommended delay between GETs is 5 seconds.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/microsoft.graph.clone"
						}
					}
				},
				{
					"name": "Teams Team Complete Migration",
					"value": "Teams Team Complete Migration",
					"action": "Invoke action completeMigration",
					"description": "Complete the message migration process by removing `migration mode` from a team. `Migration mode` is a special state where certain operations are barred, like message POST and membership operations during the data migration process. After a **completeMigration** request is made, you cannot import additional messages into the team. You can add members to the team after the request returns a successful response.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/microsoft.graph.completeMigration"
						}
					}
				},
				{
					"name": "Teams Team Send Activity Notification",
					"value": "Teams Team Send Activity Notification",
					"action": "Invoke action sendActivityNotification",
					"description": "Send an activity feed notification in the scope of a team. For more details about sending notifications and the requirements for doing so, see\nsending Teams activity notifications.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/microsoft.graph.sendActivityNotification"
						}
					}
				},
				{
					"name": "Teams Team Unarchive",
					"value": "Teams Team Unarchive",
					"action": "Invoke action unarchive",
					"description": "Restore an archived team. This restores users' ability to send messages and edit the team, abiding by tenant and team settings. Teams are archived using the archive API. Unarchiving is an async operation. A team is unarchived once the async operation completes successfully, which may occur subsequent to a response from this API.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/microsoft.graph.unarchive"
						}
					}
				},
				{
					"name": "Teams Team Primary Channel Members Add",
					"value": "Teams Team Primary Channel Members Add",
					"action": "Invoke action add",
					"description": "Add multiple members in a single request to a team. The response provides details about which memberships could and couldn't be created.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/primaryChannel/members/microsoft.graph.add"
						}
					}
				},
				{
					"name": "Teams Team Primary Channel Messages Chat Message Soft Delete",
					"value": "Teams Team Primary Channel Messages Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Teams Team Primary Channel Messages Chat Message Undo Soft Delete",
					"value": "Teams Team Primary Channel Messages Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Teams Team Primary Channel Messages Chat Message Replies Chat Message Soft Delete",
					"value": "Teams Team Primary Channel Messages Chat Message Replies Chat Message Soft Delete",
					"action": "Invoke action softDelete",
					"description": "Invoke action softDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.softDelete"
						}
					}
				},
				{
					"name": "Teams Team Primary Channel Messages Chat Message Replies Chat Message Undo Soft Delete",
					"value": "Teams Team Primary Channel Messages Chat Message Replies Chat Message Undo Soft Delete",
					"action": "Invoke action undoSoftDelete",
					"description": "Invoke action undoSoftDelete",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/primaryChannel/messages/{{$parameter[\"chatMessage-id\"]}}/replies/{{$parameter[\"chatMessage-id1\"]}}/microsoft.graph.undoSoftDelete"
						}
					}
				},
				{
					"name": "Teams Team Primary Channel Complete Migration",
					"value": "Teams Team Primary Channel Complete Migration",
					"action": "Invoke action completeMigration",
					"description": "Complete the message migration process by removing `migration mode` from a channel in a team. `Migration mode` is a special state that prevents certain operations, like sending messages and adding members, during the data migration process. After a **completeMigration** request is made, you cannot import additional messages into the team. You can add members to the team after the request returns a successful response.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/primaryChannel/microsoft.graph.completeMigration"
						}
					}
				},
				{
					"name": "Teams Team Primary Channel Provision Email",
					"value": "Teams Team Primary Channel Provision Email",
					"action": "Invoke action provisionEmail",
					"description": "Provision an email address for a channel. Microsoft Teams doesn't automatically provision an email address for a **channel** by default. To have Teams provision an email address, you can call **provisionEmail**, or through the Teams user interface, select **Get email address**, which triggers Teams to generate an email address if it has not already provisioned one. To remove the email address of a **channel**, use the removeEmail method.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/primaryChannel/microsoft.graph.provisionEmail"
						}
					}
				},
				{
					"name": "Teams Team Primary Channel Remove Email",
					"value": "Teams Team Primary Channel Remove Email",
					"action": "Invoke action removeEmail",
					"description": "Remove the email address of a channel. You can remove an email address only if it was provisioned using the provisionEmail method or through the Microsoft Teams client.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/primaryChannel/microsoft.graph.removeEmail"
						}
					}
				},
				{
					"name": "Teams Team Schedule Share",
					"value": "Teams Team Schedule Share",
					"action": "Invoke action share",
					"description": "Share a schedule time range with schedule members.\nMake the collections of shift, openshift and timeOff items in the specified time range of the schedule viewable by the specified team members, including employees and managers.\nEach shift, openshift and timeOff instance in a schedule supports a draft version and a shared version of the item. The draft version is viewable by only managers, and the shared version is viewable by employees and managers. For each shift, openshift and timeOff instance in the specified time range, the share action updates the shared version from the draft version, so that in addition to managers, employees can also view the most current information about the item. The **notifyTeam** parameter further specifies which employees can view the item.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/teams/{{$parameter[\"team-id\"]}}/schedule/microsoft.graph.share"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /teams/{team-id}/channels/{channel-id}/members/microsoft.graph.add",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Channels Channel Members Add"
					]
				}
			}
		},
		{
			"displayName": "Values",
			"name": "values",
			"type": "json",
			"default": "[\n  {\n    \"roles\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "values",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Channels Channel Members Add"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Channels Channel Messages Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Channels Channel Messages Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Channels Channel Messages Chat Message Replies Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/channels/{channel-id}/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Channels Channel Messages Chat Message Replies Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/channels/{channel-id}/microsoft.graph.completeMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Channels Channel Complete Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/channels/{channel-id}/microsoft.graph.provisionEmail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Channels Channel Provision Email"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/channels/{channel-id}/microsoft.graph.removeEmail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Channels Channel Remove Email"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/installedApps/{teamsAppInstallation-id}/microsoft.graph.upgrade",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Installed Apps Teams App Installation Upgrade"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/members/microsoft.graph.add",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Members Add"
					]
				}
			}
		},
		{
			"displayName": "Values",
			"name": "values",
			"type": "json",
			"default": "[\n  {\n    \"roles\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "values",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Members Add"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/microsoft.graph.archive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Archive"
					]
				}
			}
		},
		{
			"displayName": "Should Set Spo Site Read Only For Members",
			"name": "shouldSetSpoSiteReadOnlyForMembers",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "shouldSetSpoSiteReadOnlyForMembers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Archive"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/microsoft.graph.clone",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Classification",
			"name": "classification",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "classification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Description",
			"name": "description",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "description",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Display Name",
			"name": "displayName",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "displayName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Mail Nickname",
			"name": "mailNickname",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "mailNickname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Parts To Clone",
			"name": "partsToClone",
			"type": "options",
			"default": "apps",
			"options": [
				{
					"name": "Apps",
					"value": "apps"
				},
				{
					"name": "Tabs",
					"value": "tabs"
				},
				{
					"name": "Settings",
					"value": "settings"
				},
				{
					"name": "Channels",
					"value": "channels"
				},
				{
					"name": "Members",
					"value": "members"
				}
			],
			"routing": {
				"send": {
					"property": "partsToClone",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "Visibility",
			"name": "visibility",
			"type": "options",
			"default": "private",
			"options": [
				{
					"name": "Private",
					"value": "private"
				},
				{
					"name": "Public",
					"value": "public"
				},
				{
					"name": "Hidden Membership",
					"value": "hiddenMembership"
				},
				{
					"name": "Unknown Future Value",
					"value": "unknownFutureValue"
				}
			],
			"routing": {
				"send": {
					"property": "visibility",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Clone"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/microsoft.graph.completeMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Complete Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/microsoft.graph.sendActivityNotification",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Activity Type",
			"name": "activityType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "activityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Chain Id",
			"name": "chainId",
			"type": "number",
			"default": 0,
			"routing": {
				"send": {
					"property": "chainId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Preview Text",
			"name": "previewText",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "previewText",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Recipient",
			"name": "recipient",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "recipient",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Template Parameters",
			"name": "templateParameters",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "templateParameters",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "Topic",
			"name": "topic",
			"type": "json",
			"default": "{}",
			"routing": {
				"send": {
					"property": "topic",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Send Activity Notification"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/microsoft.graph.unarchive",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Unarchive"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/primaryChannel/members/microsoft.graph.add",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Primary Channel Members Add"
					]
				}
			}
		},
		{
			"displayName": "Values",
			"name": "values",
			"type": "json",
			"default": "[\n  {\n    \"roles\": [\n      null\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "values",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Primary Channel Members Add"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/primaryChannel/messages/{chatMessage-id}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Primary Channel Messages Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/primaryChannel/messages/{chatMessage-id}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Primary Channel Messages Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.softDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Primary Channel Messages Chat Message Replies Chat Message Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/primaryChannel/messages/{chatMessage-id}/replies/{chatMessage-id1}/microsoft.graph.undoSoftDelete",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Primary Channel Messages Chat Message Replies Chat Message Undo Soft Delete"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/primaryChannel/microsoft.graph.completeMigration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Primary Channel Complete Migration"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/primaryChannel/microsoft.graph.provisionEmail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Primary Channel Provision Email"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/primaryChannel/microsoft.graph.removeEmail",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Primary Channel Remove Email"
					]
				}
			}
		},
		{
			"displayName": "POST /teams/{team-id}/schedule/microsoft.graph.share",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Schedule Share"
					]
				}
			}
		},
		{
			"displayName": "End Date Time",
			"name": "endDateTime",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "endDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Schedule Share"
					]
				}
			}
		},
		{
			"displayName": "Notify Team",
			"name": "notifyTeam",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "notifyTeam",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Schedule Share"
					]
				}
			}
		},
		{
			"displayName": "Start Date Time",
			"name": "startDateTime",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "startDateTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Teams Actions"
					],
					"operation": [
						"Teams Team Schedule Share"
					]
				}
			}
		},
];
