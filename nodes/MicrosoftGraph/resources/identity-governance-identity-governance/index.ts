import type { INodeProperties } from 'n8n-workflow';

export const identityGovernanceIdentityGovernanceDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Identity Governance"
					]
				}
			},
			"options": [
				{
					"name": "Identity Governance Identity Governance Get Identity Governance",
					"value": "Identity Governance Identity Governance Get Identity Governance",
					"action": "Get identityGovernance",
					"description": "Get identityGovernance",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/identityGovernance"
						}
					}
				},
				{
					"name": "Identity Governance Identity Governance Update Identity Governance",
					"value": "Identity Governance Identity Governance Update Identity Governance",
					"action": "Update identityGovernance",
					"description": "Update identityGovernance",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/identityGovernance"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /identityGovernance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Identity Governance"
					],
					"operation": [
						"Identity Governance Identity Governance Get Identity Governance"
					]
				}
			}
		},
		{
			"displayName": "Select",
			"name": "%24select",
			"description": "Select properties to be returned",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$select",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Identity Governance"
					],
					"operation": [
						"Identity Governance Identity Governance Get Identity Governance"
					]
				}
			}
		},
		{
			"displayName": "Expand",
			"name": "%24expand",
			"description": "Expand related entities",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "$expand",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Identity Governance"
					],
					"operation": [
						"Identity Governance Identity Governance Get Identity Governance"
					]
				}
			}
		},
		{
			"displayName": "PATCH /identityGovernance",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Identity Governance"
					],
					"operation": [
						"Identity Governance Identity Governance Update Identity Governance"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Odata Type",
			"name": "@odata-type",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "@odata.type",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Identity Governance"
					],
					"operation": [
						"Identity Governance Identity Governance Update Identity Governance"
					]
				}
			}
		},
		{
			"displayName": "Access Reviews",
			"name": "accessReviews",
			"type": "string",
			"default": {
				"definitions": [
					{
						"additionalNotificationRecipients": [
							{
								"notificationRecipientScope": {}
							}
						],
						"createdBy": {
							"@odata.type": "#microsoft.graph.userIdentity"
						},
						"fallbackReviewers": [
							{}
						],
						"instanceEnumerationScope": {},
						"instances": [
							{
								"contactedReviewers": [
									{}
								],
								"decisions": [
									{
										"appliedBy": {},
										"principal": {},
										"resource": {},
										"reviewedBy": {}
									}
								],
								"fallbackReviewers": [
									{}
								],
								"reviewers": [
									{}
								],
								"scope": {},
								"stages": [
									{
										"decisions": [
											{}
										],
										"fallbackReviewers": [
											{}
										],
										"reviewers": [
											{}
										]
									}
								]
							}
						],
						"reviewers": [
							{}
						],
						"scope": {},
						"settings": {
							"applyActions": [
								{}
							],
							"recurrence": {
								"pattern": {
									"daysOfWeek": [
										null
									],
									"firstDayOfWeek": {}
								},
								"range": {}
							}
						},
						"stageSettings": [
							{
								"decisionsThatWillMoveToNextStage": [
									null
								],
								"dependsOn": [
									null
								],
								"fallbackReviewers": [
									{}
								],
								"reviewers": [
									{}
								]
							}
						]
					}
				],
				"historyDefinitions": [
					{
						"createdBy": {},
						"decisions": [
							null
						],
						"instances": [
							{}
						],
						"scheduleSettings": {
							"recurrence": {}
						},
						"scopes": [
							{}
						],
						"status": {}
					}
				]
			},
			"routing": {
				"send": {
					"property": "accessReviews",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Identity Governance"
					],
					"operation": [
						"Identity Governance Identity Governance Update Identity Governance"
					]
				}
			}
		},
		{
			"displayName": "App Consent",
			"name": "appConsent",
			"type": "string",
			"default": {
				"appConsentRequests": [
					{
						"pendingScopes": [
							{}
						],
						"userConsentRequests": [
							{
								"createdBy": {
									"application": {},
									"device": {},
									"user": {}
								},
								"approval": {
									"stages": [
										{
											"reviewedBy": {}
										}
									]
								}
							}
						]
					}
				]
			},
			"routing": {
				"send": {
					"property": "appConsent",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Identity Governance"
					],
					"operation": [
						"Identity Governance Identity Governance Update Identity Governance"
					]
				}
			}
		},
		{
			"displayName": "Entitlement Management",
			"name": "entitlementManagement",
			"type": "string",
			"default": {
				"accessPackageAssignmentApprovals": [
					{
						"stages": [
							{
								"reviewedBy": {}
							}
						]
					}
				],
				"accessPackages": [
					{
						"accessPackagesIncompatibleWith": [
							{}
						],
						"assignmentPolicies": [
							{
								"accessPackage": {},
								"automaticRequestSettings": {},
								"catalog": {
									"accessPackages": [
										{}
									]
								},
								"expiration": {},
								"questions": [
									{
										"localizations": [
											{}
										]
									}
								],
								"requestApprovalSettings": {
									"stages": [
										{
											"escalationApprovers": [
												{}
											],
											"fallbackEscalationApprovers": [
												{}
											],
											"fallbackPrimaryApprovers": [
												{}
											],
											"primaryApprovers": [
												{}
											]
										}
									]
								},
								"requestorSettings": {
									"onBehalfRequestors": [
										{}
									]
								},
								"reviewSettings": {
									"fallbackReviewers": [
										{}
									],
									"primaryReviewers": [
										{}
									],
									"schedule": {
										"expiration": {},
										"recurrence": {
											"pattern": {
												"daysOfWeek": [
													null
												],
												"firstDayOfWeek": {}
											},
											"range": {}
										}
									}
								},
								"specificAllowedTargets": [
									{}
								]
							}
						],
						"catalog": {},
						"incompatibleAccessPackages": [
							{}
						],
						"incompatibleGroups": [
							{
								"@odata.type": "#microsoft.graph.group",
								"acceptedSenders": [
									{}
								],
								"appRoleAssignments": [
									{
										"@odata.type": "#microsoft.graph.appRoleAssignment"
									}
								],
								"assignedLabels": [
									{}
								],
								"assignedLicenses": [
									{
										"disabledPlans": [
											null
										]
									}
								],
								"calendar": {
									"allowedOnlineMeetingProviders": [
										null
									],
									"calendarPermissions": [
										{
											"allowedRoles": [
												null
											],
											"emailAddress": {},
											"role": {}
										}
									],
									"calendarView": [
										{
											"@odata.type": "#microsoft.graph.event",
											"categories": [
												null
											],
											"attachments": [
												{}
											],
											"attendees": [
												{
													"@odata.type": "#microsoft.graph.attendee",
													"emailAddress": {},
													"proposedNewTime": {
														"end": {},
														"start": {}
													},
													"status": {}
												}
											],
											"body": {},
											"calendar": {},
											"end": {},
											"extensions": [
												{}
											],
											"instances": [
												{}
											],
											"location": {
												"address": {},
												"coordinates": {}
											},
											"locations": [
												{}
											],
											"multiValueExtendedProperties": [
												{
													"value": [
														null
													]
												}
											],
											"onlineMeeting": {
												"phones": [
													{}
												],
												"tollFreeNumbers": [
													null
												]
											},
											"onlineMeetingProvider": {},
											"organizer": {},
											"recurrence": {},
											"responseStatus": {},
											"singleValueExtendedProperties": [
												{}
											],
											"start": {}
										}
									],
									"defaultOnlineMeetingProvider": {},
									"events": [
										{}
									],
									"multiValueExtendedProperties": [
										{}
									],
									"owner": {},
									"singleValueExtendedProperties": [
										{}
									]
								},
								"calendarView": [
									{}
								],
								"conversations": [
									{
										"threads": [
											{
												"ccRecipients": [
													{}
												],
												"posts": [
													{
														"@odata.type": "#microsoft.graph.post",
														"attachments": [
															{}
														],
														"body": {},
														"extensions": [
															{}
														],
														"from": {},
														"inReplyTo": {},
														"multiValueExtendedProperties": [
															{}
														],
														"newParticipants": [
															{}
														],
														"sender": {},
														"singleValueExtendedProperties": [
															{}
														]
													}
												],
												"toRecipients": [
													{}
												],
												"uniqueSenders": [
													null
												]
											}
										],
										"uniqueSenders": [
											null
										]
									}
								],
								"createdOnBehalfOf": {},
								"drive": {
									"@odata.type": "#microsoft.graph.drive",
									"createdBy": {
										"application": {},
										"device": {},
										"user": {}
									},
									"createdByUser": {
										"@odata.type": "#microsoft.graph.user",
										"activities": [
											{
												"contentInfo": {},
												"historyItems": [
													{
														"activity": {}
													}
												],
												"status": {},
												"visualElements": {
													"attribution": {},
													"content": {}
												}
											}
										],
										"agreementAcceptances": [
											{}
										],
										"appRoleAssignments": [
											{}
										],
										"assignedLicenses": [
											{}
										],
										"assignedPlans": [
											{}
										],
										"authentication": {
											"emailMethods": [
												{
													"@odata.type": "#microsoft.graph.emailAuthenticationMethod"
												}
											],
											"fido2Methods": [
												{
													"@odata.type": "#microsoft.graph.fido2AuthenticationMethod",
													"attestationCertificates": [
														null
													]
												}
											],
											"methods": [
												{}
											],
											"microsoftAuthenticatorMethods": [
												{
													"@odata.type": "#microsoft.graph.microsoftAuthenticatorAuthenticationMethod",
													"device": {
														"@odata.type": "#microsoft.graph.device",
														"alternativeSecurityIds": [
															{}
														],
														"extensions": [
															{}
														],
														"memberOf": [
															{}
														],
														"physicalIds": [
															null
														],
														"registeredOwners": [
															{}
														],
														"registeredUsers": [
															{}
														],
														"systemLabels": [
															null
														],
														"transitiveMemberOf": [
															{}
														]
													}
												}
											],
											"operations": [
												{}
											],
											"passwordMethods": [
												{
													"@odata.type": "#microsoft.graph.passwordAuthenticationMethod"
												}
											],
											"phoneMethods": [
												{
													"@odata.type": "#microsoft.graph.phoneAuthenticationMethod"
												}
											],
											"softwareOathMethods": [
												{
													"@odata.type": "#microsoft.graph.softwareOathAuthenticationMethod"
												}
											],
											"temporaryAccessPassMethods": [
												{
													"@odata.type": "#microsoft.graph.temporaryAccessPassAuthenticationMethod"
												}
											],
											"windowsHelloForBusinessMethods": [
												{
													"@odata.type": "#microsoft.graph.windowsHelloForBusinessAuthenticationMethod",
													"device": {}
												}
											]
										},
										"authorizationInfo": {
											"certificateUserIds": [
												null
											]
										},
										"businessPhones": [
											null
										],
										"calendar": {},
										"calendarGroups": [
											{
												"calendars": [
													{}
												]
											}
										],
										"calendarView": [
											{}
										],
										"calendars": [
											{}
										],
										"chats": [
											{
												"installedApps": [
													{
														"teamsApp": {
															"appDefinitions": [
																{
																	"bot": {},
																	"createdBy": {}
																}
															]
														},
														"teamsAppDefinition": {}
													}
												],
												"lastMessagePreview": {
													"body": {},
													"eventDetail": {},
													"from": {
														"@odata.type": "#microsoft.graph.chatMessageFromIdentitySet"
													}
												},
												"members": [
													{
														"roles": [
															null
														]
													}
												],
												"messages": [
													{
														"attachments": [
															{}
														],
														"body": {},
														"channelIdentity": {},
														"eventDetail": {},
														"from": {},
														"hostedContents": [
															{}
														],
														"mentions": [
															{
																"mentioned": {
																	"@odata.type": "#microsoft.graph.chatMessageMentionedIdentitySet",
																	"conversation": {
																		"@odata.type": "#microsoft.graph.teamworkConversationIdentity"
																	}
																}
															}
														],
														"messageType": {},
														"policyViolation": {
															"policyTip": {
																"matchedConditionDescriptions": [
																	null
																]
															}
														},
														"reactions": [
															{
																"user": {
																	"@odata.type": "#microsoft.graph.chatMessageReactionIdentitySet"
																}
															}
														],
														"replies": [
															{}
														]
													}
												],
												"onlineMeetingInfo": {
													"organizer": {
														"@odata.type": "#microsoft.graph.teamworkUserIdentity"
													}
												},
												"pinnedMessages": [
													{
														"message": {}
													}
												],
												"tabs": [
													{
														"configuration": {},
														"teamsApp": {}
													}
												],
												"viewpoint": {}
											}
										],
										"contactFolders": [
											{
												"childFolders": [
													{}
												],
												"contacts": [
													{
														"@odata.type": "#microsoft.graph.contact",
														"businessAddress": {},
														"businessPhones": [
															null
														],
														"children": [
															null
														],
														"emailAddresses": [
															{}
														],
														"extensions": [
															{}
														],
														"homeAddress": {},
														"homePhones": [
															null
														],
														"imAddresses": [
															null
														],
														"multiValueExtendedProperties": [
															{}
														],
														"otherAddress": {},
														"photo": {},
														"singleValueExtendedProperties": [
															{}
														]
													}
												],
												"multiValueExtendedProperties": [
													{}
												],
												"singleValueExtendedProperties": [
													{}
												]
											}
										],
										"contacts": [
											{}
										],
										"createdObjects": [
											{}
										],
										"deviceManagementTroubleshootingEvents": [
											{}
										],
										"directReports": [
											{}
										],
										"drive": {},
										"drives": [
											{}
										],
										"employeeOrgData": {},
										"events": [
											{}
										],
										"extensions": [
											{}
										],
										"followedSites": [
											{
												"@odata.type": "#microsoft.graph.site",
												"analytics": {
													"allTime": {
														"access": {},
														"activities": [
															{
																"access": {},
																"actor": {},
																"driveItem": {
																	"@odata.type": "#microsoft.graph.driveItem",
																	"analytics": {},
																	"audio": {},
																	"bundle": {
																		"album": {}
																	},
																	"children": [
																		{}
																	],
																	"deleted": {},
																	"file": {
																		"hashes": {}
																	},
																	"fileSystemInfo": {},
																	"folder": {
																		"view": {}
																	},
																	"image": {},
																	"listItem": {
																		"@odata.type": "#microsoft.graph.listItem",
																		"analytics": {},
																		"contentType": {},
																		"documentSetVersions": [
																			{
																				"@odata.type": "#microsoft.graph.documentSetVersion",
																				"lastModifiedBy": {},
																				"publication": {},
																				"fields": {},
																				"createdBy": {},
																				"items": [
																					{}
																				]
																			}
																		],
																		"driveItem": {},
																		"fields": {},
																		"sharepointIds": {},
																		"versions": [
																			{}
																		]
																	},
																	"location": {},
																	"malware": {},
																	"package": {},
																	"pendingOperations": {
																		"pendingContentUpdate": {}
																	},
																	"permissions": [
																		{
																			"grantedTo": {},
																			"grantedToIdentities": [
																				{}
																			],
																			"grantedToIdentitiesV2": [
																				{
																					"@odata.type": "#microsoft.graph.sharePointIdentitySet",
																					"group": {},
																					"siteGroup": {
																						"@odata.type": "#microsoft.graph.sharePointIdentity"
																					},
																					"siteUser": {}
																				}
																			],
																			"grantedToV2": {},
																			"inheritedFrom": {
																				"sharepointIds": {}
																			},
																			"invitation": {
																				"invitedBy": {}
																			},
																			"link": {
																				"application": {}
																			},
																			"roles": [
																				null
																			]
																		}
																	],
																	"photo": {},
																	"publication": {},
																	"remoteItem": {
																		"createdBy": {},
																		"file": {},
																		"fileSystemInfo": {},
																		"folder": {},
																		"image": {},
																		"lastModifiedBy": {},
																		"package": {},
																		"parentReference": {},
																		"shared": {
																			"owner": {},
																			"sharedBy": {}
																		},
																		"sharepointIds": {},
																		"specialFolder": {},
																		"video": {}
																	},
																	"root": {},
																	"searchResult": {},
																	"shared": {},
																	"sharepointIds": {},
																	"specialFolder": {},
																	"subscriptions": [
																		{}
																	],
																	"thumbnails": [
																		{
																			"large": {},
																			"medium": {},
																			"small": {},
																			"source": {}
																		}
																	],
																	"versions": [
																		{
																			"@odata.type": "#microsoft.graph.driveItemVersion"
																		}
																	],
																	"video": {},
																	"workbook": {
																		"application": {},
																		"comments": [
																			{
																				"replies": [
																					{}
																				]
																			}
																		],
																		"functions": {},
																		"names": [
																			{
																				"value": {},
																				"worksheet": {
																					"charts": [
																						{
																							"axes": {
																								"categoryAxis": {
																									"format": {
																										"font": {},
																										"line": {}
																									},
																									"majorGridlines": {
																										"format": {
																											"line": {}
																										}
																									},
																									"majorUnit": {},
																									"maximum": {},
																									"minimum": {},
																									"minorGridlines": {},
																									"minorUnit": {},
																									"title": {
																										"format": {
																											"font": {}
																										}
																									}
																								},
																								"seriesAxis": {},
																								"valueAxis": {}
																							},
																							"dataLabels": {
																								"format": {
																									"fill": {},
																									"font": {}
																								}
																							},
																							"format": {
																								"fill": {},
																								"font": {}
																							},
																							"legend": {
																								"format": {
																									"fill": {},
																									"font": {}
																								}
																							},
																							"series": [
																								{
																									"format": {
																										"fill": {},
																										"line": {}
																									},
																									"points": [
																										{
																											"format": {
																												"fill": {}
																											},
																											"value": {}
																										}
																									]
																								}
																							],
																							"title": {
																								"format": {
																									"fill": {},
																									"font": {}
																								}
																							},
																							"worksheet": {}
																						}
																					],
																					"names": [
																						{}
																					],
																					"pivotTables": [
																						{
																							"worksheet": {}
																						}
																					],
																					"protection": {
																						"options": {}
																					},
																					"tables": [
																						{
																							"columns": [
																								{
																									"filter": {
																										"criteria": {
																											"icon": {},
																											"values": {}
																										}
																									},
																									"values": {}
																								}
																							],
																							"rows": [
																								{
																									"values": {}
																								}
																							],
																							"sort": {
																								"fields": [
																									{
																										"icon": {}
																									}
																								]
																							},
																							"worksheet": {}
																						}
																					]
																				}
																			}
																		],
																		"operations": [
																			{
																				"error": {
																					"innerError": {}
																				}
																			}
																		],
																		"tables": [
																			{}
																		],
																		"worksheets": [
																			{}
																		]
																	}
																}
															}
														],
														"create": {},
														"delete": {},
														"edit": {},
														"incompleteData": {},
														"move": {}
													},
													"itemActivityStats": [
														{}
													],
													"lastSevenDays": {}
												},
												"columns": [
													{
														"boolean": {},
														"calculated": {},
														"choice": {
															"choices": [
																null
															]
														},
														"contentApprovalStatus": {},
														"currency": {},
														"dateTime": {},
														"defaultValue": {},
														"geolocation": {},
														"hyperlinkOrPicture": {},
														"lookup": {},
														"number": {},
														"personOrGroup": {},
														"sourceColumn": {},
														"sourceContentType": {},
														"term": {
															"parentTerm": {
																"children": [
																	{}
																],
																"descriptions": [
																	{}
																],
																"labels": [
																	{}
																],
																"properties": [
																	{}
																],
																"relations": [
																	{
																		"fromTerm": {},
																		"set": {
																			"children": [
																				{}
																			],
																			"localizedNames": [
																				{}
																			],
																			"parentGroup": {
																				"sets": [
																					{}
																				]
																			},
																			"properties": [
																				{}
																			],
																			"relations": [
																				{}
																			],
																			"terms": [
																				{}
																			]
																		},
																		"toTerm": {}
																	}
																],
																"set": {}
															},
															"termSet": {}
														},
														"text": {},
														"thumbnail": {},
														"validation": {
															"descriptions": [
																{}
															]
														}
													}
												],
												"contentTypes": [
													{
														"associatedHubsUrls": [
															null
														],
														"base": {},
														"baseTypes": [
															{}
														],
														"columnLinks": [
															{}
														],
														"columnPositions": [
															{}
														],
														"columns": [
															{}
														],
														"documentSet": {
															"allowedContentTypes": [
																{}
															],
															"defaultContents": [
																{
																	"contentType": {}
																}
															],
															"sharedColumns": [
																{}
															],
															"welcomePageColumns": [
																{}
															]
														},
														"documentTemplate": {},
														"inheritedFrom": {},
														"order": {}
													}
												],
												"drive": {},
												"drives": [
													{}
												],
												"error": {
													"details": [
														{}
													],
													"innerError": {
														"details": [
															{}
														]
													}
												},
												"externalColumns": [
													{}
												],
												"items": [
													{}
												],
												"lists": [
													{
														"@odata.type": "#microsoft.graph.list",
														"columns": [
															{}
														],
														"contentTypes": [
															{}
														],
														"drive": {},
														"items": [
															{}
														],
														"list": {},
														"operations": [
															{
																"error": {}
															}
														],
														"sharepointIds": {},
														"subscriptions": [
															{}
														],
														"system": {}
													}
												],
												"onenote": {
													"notebooks": [
														{
															"@odata.type": "#microsoft.graph.notebook",
															"createdBy": {},
															"lastModifiedBy": {},
															"links": {
																"oneNoteClientUrl": {},
																"oneNoteWebUrl": {}
															},
															"sectionGroups": [
																{
																	"@odata.type": "#microsoft.graph.sectionGroup",
																	"parentNotebook": {},
																	"parentSectionGroup": {},
																	"sectionGroups": [
																		{}
																	],
																	"sections": [
																		{
																			"@odata.type": "#microsoft.graph.onenoteSection",
																			"links": {
																				"oneNoteClientUrl": {},
																				"oneNoteWebUrl": {}
																			},
																			"pages": [
																				{
																					"@odata.type": "#microsoft.graph.onenotePage",
																					"links": {
																						"oneNoteClientUrl": {},
																						"oneNoteWebUrl": {}
																					},
																					"parentNotebook": {},
																					"parentSection": {},
																					"userTags": [
																						null
																					]
																				}
																			],
																			"parentNotebook": {},
																			"parentSectionGroup": {}
																		}
																	]
																}
															],
															"sections": [
																{}
															]
														}
													],
													"operations": [
														{
															"error": {}
														}
													],
													"pages": [
														{}
													],
													"resources": [
														{
															"@odata.type": "#microsoft.graph.onenoteResource"
														}
													],
													"sectionGroups": [
														{}
													],
													"sections": [
														{}
													]
												},
												"operations": [
													{}
												],
												"permissions": [
													{}
												],
												"root": {},
												"sharepointIds": {},
												"siteCollection": {
													"root": {}
												},
												"sites": [
													{}
												],
												"termStore": {
													"groups": [
														{}
													],
													"languageTags": [
														null
													],
													"sets": [
														{}
													]
												},
												"termStores": [
													{}
												]
											}
										],
										"identities": [
											{}
										],
										"imAddresses": [
											null
										],
										"inferenceClassification": {
											"overrides": [
												{
													"senderEmailAddress": {}
												}
											]
										},
										"insights": {
											"shared": [
												{
													"lastShared": {
														"sharedBy": {},
														"sharingReference": {}
													},
													"lastSharedMethod": {},
													"resource": {},
													"resourceReference": {},
													"resourceVisualization": {},
													"sharingHistory": [
														{}
													]
												}
											],
											"trending": [
												{
													"resource": {},
													"resourceReference": {},
													"resourceVisualization": {}
												}
											],
											"used": [
												{
													"lastUsed": {},
													"resource": {},
													"resourceReference": {},
													"resourceVisualization": {}
												}
											]
										},
										"interests": [
											null
										],
										"joinedTeams": [
											{
												"allChannels": [
													{
														"filesFolder": {},
														"members": [
															{}
														],
														"messages": [
															{}
														],
														"sharedWithTeams": [
															{
																"team": {},
																"allowedMembers": [
																	{}
																]
															}
														],
														"tabs": [
															{}
														]
													}
												],
												"channels": [
													{}
												],
												"funSettings": {},
												"group": {},
												"guestSettings": {},
												"incomingChannels": [
													{}
												],
												"installedApps": [
													{}
												],
												"memberSettings": {},
												"members": [
													{}
												],
												"messagingSettings": {},
												"operations": [
													{
														"error": {}
													}
												],
												"photo": {},
												"primaryChannel": {},
												"schedule": {
													"offerShiftRequests": [
														{
															"@odata.type": "#microsoft.graph.offerShiftRequest",
															"lastModifiedBy": {}
														}
													],
													"openShiftChangeRequests": [
														{
															"@odata.type": "#microsoft.graph.openShiftChangeRequest"
														}
													],
													"openShifts": [
														{
															"@odata.type": "#microsoft.graph.openShift",
															"draftOpenShift": {
																"@odata.type": "#microsoft.graph.openShiftItem",
																"activities": [
																	{
																		"theme": {}
																	}
																]
															},
															"sharedOpenShift": {}
														}
													],
													"provisionStatus": {},
													"schedulingGroups": [
														{
															"@odata.type": "#microsoft.graph.schedulingGroup",
															"userIds": [
																null
															]
														}
													],
													"shifts": [
														{
															"@odata.type": "#microsoft.graph.shift",
															"draftShift": {},
															"sharedShift": {}
														}
													],
													"swapShiftsChangeRequests": [
														{
															"@odata.type": "#microsoft.graph.swapShiftsChangeRequest"
														}
													],
													"timeOffReasons": [
														{
															"@odata.type": "#microsoft.graph.timeOffReason"
														}
													],
													"timeOffRequests": [
														{
															"@odata.type": "#microsoft.graph.timeOffRequest"
														}
													],
													"timesOff": [
														{
															"@odata.type": "#microsoft.graph.timeOff",
															"draftTimeOff": {},
															"sharedTimeOff": {}
														}
													],
													"workforceIntegrationIds": [
														null
													]
												},
												"summary": {},
												"tags": [
													{
														"members": [
															{}
														]
													}
												],
												"template": {}
											}
										],
										"licenseAssignmentStates": [
											{
												"disabledPlans": [
													null
												]
											}
										],
										"licenseDetails": [
											{
												"servicePlans": [
													{}
												]
											}
										],
										"mailFolders": [
											{
												"childFolders": [
													{}
												],
												"messageRules": [
													{
														"actions": {
															"assignCategories": [
																null
															],
															"forwardAsAttachmentTo": [
																{}
															],
															"forwardTo": [
																{}
															],
															"markImportance": {},
															"redirectTo": [
																{}
															]
														},
														"conditions": {
															"bodyContains": [
																null
															],
															"bodyOrSubjectContains": [
																null
															],
															"categories": [
																null
															],
															"fromAddresses": [
																{}
															],
															"headerContains": [
																null
															],
															"importance": {},
															"recipientContains": [
																null
															],
															"senderContains": [
																null
															],
															"sensitivity": {},
															"sentToAddresses": [
																{}
															],
															"subjectContains": [
																null
															],
															"withinSizeRange": {}
														},
														"exceptions": {}
													}
												],
												"messages": [
													{
														"@odata.type": "#microsoft.graph.message",
														"attachments": [
															{}
														],
														"bccRecipients": [
															{}
														],
														"body": {},
														"ccRecipients": [
															{}
														],
														"extensions": [
															{}
														],
														"flag": {
															"completedDateTime": {},
															"dueDateTime": {},
															"startDateTime": {}
														},
														"from": {},
														"importance": {},
														"inferenceClassification": {},
														"internetMessageHeaders": [
															{}
														],
														"multiValueExtendedProperties": [
															{}
														],
														"replyTo": [
															{}
														],
														"sender": {},
														"singleValueExtendedProperties": [
															{}
														],
														"toRecipients": [
															{}
														],
														"uniqueBody": {}
													}
												],
												"multiValueExtendedProperties": [
													{}
												],
												"singleValueExtendedProperties": [
													{}
												]
											}
										],
										"mailboxSettings": {
											"automaticRepliesSetting": {
												"scheduledEndDateTime": {},
												"scheduledStartDateTime": {}
											},
											"language": {},
											"workingHours": {
												"daysOfWeek": [
													{}
												],
												"timeZone": {}
											}
										},
										"managedAppRegistrations": [
											{
												"appIdentifier": {},
												"appliedPolicies": [
													{}
												],
												"flaggedReasons": [
													null
												],
												"intendedPolicies": [
													{}
												],
												"operations": [
													{}
												]
											}
										],
										"managedDevices": [
											{
												"configurationManagerClientEnabledFeatures": {},
												"deviceActionResults": [
													{}
												],
												"deviceCategory": {},
												"deviceCompliancePolicyStates": [
													{
														"settingStates": [
															{
																"sources": [
																	{}
																]
															}
														],
														"state": {}
													}
												],
												"deviceConfigurationStates": [
													{
														"platformType": {},
														"settingStates": [
															{
																"sources": [
																	{}
																],
																"state": {}
															}
														],
														"state": {}
													}
												],
												"deviceHealthAttestationState": {},
												"users": [
													{}
												]
											}
										],
										"manager": {},
										"memberOf": [
											{}
										],
										"messages": [
											{}
										],
										"oauth2PermissionGrants": [
											{}
										],
										"onPremisesExtensionAttributes": {},
										"onPremisesProvisioningErrors": [
											{}
										],
										"onenote": {},
										"onlineMeetings": [
											{
												"attendanceReports": [
													{
														"attendanceRecords": [
															{
																"attendanceIntervals": [
																	{}
																],
																"identity": {}
															}
														]
													}
												],
												"audioConferencing": {
													"tollFreeNumbers": [
														null
													],
													"tollNumbers": [
														null
													]
												},
												"broadcastSettings": {
													"captions": {
														"translationLanguages": [
															null
														]
													}
												},
												"chatInfo": {},
												"joinInformation": {},
												"joinMeetingIdSettings": {},
												"lobbyBypassSettings": {},
												"participants": {
													"attendees": [
														{
															"identity": {}
														}
													],
													"organizer": {}
												}
											}
										],
										"otherMails": [
											null
										],
										"outlook": {
											"masterCategories": [
												{}
											]
										},
										"ownedDevices": [
											{}
										],
										"ownedObjects": [
											{}
										],
										"passwordProfile": {},
										"pastProjects": [
											null
										],
										"people": [
											{
												"personType": {},
												"phones": [
													{}
												],
												"postalAddresses": [
													{}
												],
												"scoredEmailAddresses": [
													{}
												],
												"websites": [
													{}
												]
											}
										],
										"photo": {},
										"photos": [
											{}
										],
										"planner": {
											"plans": [
												{
													"buckets": [
														{
															"tasks": [
																{
																	"appliedCategories": {},
																	"assignedToTaskBoardFormat": {
																		"orderHintsByAssignee": {}
																	},
																	"assignments": {},
																	"bucketTaskBoardFormat": {},
																	"completedBy": {},
																	"createdBy": {},
																	"details": {
																		"checklist": {},
																		"references": {}
																	},
																	"previewType": {},
																	"progressTaskBoardFormat": {}
																}
															]
														}
													],
													"container": {},
													"createdBy": {},
													"details": {
														"categoryDescriptions": {},
														"sharedWith": {}
													},
													"tasks": [
														{}
													]
												}
											],
											"tasks": [
												{}
											]
										},
										"presence": {},
										"provisionedPlans": [
											{}
										],
										"proxyAddresses": [
											null
										],
										"registeredDevices": [
											{}
										],
										"responsibilities": [
											null
										],
										"schools": [
											null
										],
										"scopedRoleMemberOf": [
											{
												"roleMemberInfo": {}
											}
										],
										"settings": {
											"shiftPreferences": {
												"@odata.type": "#microsoft.graph.shiftPreferences",
												"availability": [
													{
														"recurrence": {},
														"timeSlots": [
															{}
														]
													}
												]
											}
										},
										"skills": [
											null
										],
										"teamwork": {
											"associatedTeams": [
												{}
											],
											"installedApps": [
												{
													"@odata.type": "#microsoft.graph.userScopeTeamsAppInstallation",
													"chat": {}
												}
											]
										},
										"todo": {
											"lists": [
												{
													"extensions": [
														{}
													],
													"tasks": [
														{
															"attachmentSessions": [
																{
																	"nextExpectedRanges": [
																		null
																	]
																}
															],
															"attachments": [
																{}
															],
															"body": {},
															"categories": [
																null
															],
															"checklistItems": [
																{}
															],
															"completedDateTime": {},
															"dueDateTime": {},
															"extensions": [
																{}
															],
															"importance": {},
															"linkedResources": [
																{}
															],
															"recurrence": {},
															"reminderDateTime": {},
															"startDateTime": {}
														}
													]
												}
											]
										},
										"transitiveMemberOf": [
											{}
										]
									},
									"lastModifiedBy": {},
									"lastModifiedByUser": {},
									"parentReference": {},
									"bundles": [
										{}
									],
									"following": [
										{}
									],
									"items": [
										{}
									],
									"list": {},
									"owner": {},
									"quota": {
										"storagePlanInformation": {}
									},
									"root": {},
									"sharePointIds": {},
									"special": [
										{}
									],
									"system": {}
								},
								"drives": [
									{}
								],
								"events": [
									{}
								],
								"extensions": [
									{}
								],
								"groupLifecyclePolicies": [
									{}
								],
								"groupTypes": [
									null
								],
								"licenseProcessingState": {},
								"memberOf": [
									{}
								],
								"members": [
									{}
								],
								"membersWithLicenseErrors": [
									{}
								],
								"onPremisesProvisioningErrors": [
									{}
								],
								"onenote": {},
								"owners": [
									{}
								],
								"permissionGrants": [
									{
										"@odata.type": "#microsoft.graph.resourceSpecificPermissionGrant"
									}
								],
								"photo": {},
								"photos": [
									{}
								],
								"planner": {
									"plans": [
										{}
									]
								},
								"proxyAddresses": [
									null
								],
								"rejectedSenders": [
									{}
								],
								"settings": [
									{
										"values": [
											{}
										]
									}
								],
								"sites": [
									{}
								],
								"team": {},
								"threads": [
									{}
								],
								"transitiveMemberOf": [
									{}
								],
								"transitiveMembers": [
									{}
								]
							}
						]
					}
				],
				"assignmentPolicies": [
					{}
				],
				"assignmentRequests": [
					{
						"accessPackage": {},
						"answers": [
							{
								"answeredQuestion": {}
							}
						],
						"assignment": {
							"accessPackage": {},
							"assignmentPolicy": {},
							"schedule": {},
							"target": {
								"connectedOrganization": {
									"externalSponsors": [
										{}
									],
									"identitySources": [
										{}
									],
									"internalSponsors": [
										{}
									]
								}
							}
						},
						"requestor": {},
						"schedule": {}
					}
				],
				"assignments": [
					{}
				],
				"catalogs": [
					{}
				],
				"connectedOrganizations": [
					{}
				],
				"settings": {}
			},
			"routing": {
				"send": {
					"property": "entitlementManagement",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Identity Governance"
					],
					"operation": [
						"Identity Governance Identity Governance Update Identity Governance"
					]
				}
			}
		},
		{
			"displayName": "Terms Of Use",
			"name": "termsOfUse",
			"type": "string",
			"default": {
				"agreementAcceptances": [
					{}
				],
				"agreements": [
					{
						"acceptances": [
							{}
						],
						"file": {
							"fileData": {},
							"localizations": [
								{
									"versions": [
										{}
									]
								}
							]
						},
						"files": [
							{}
						],
						"termsExpiration": {}
					}
				]
			},
			"routing": {
				"send": {
					"property": "termsOfUse",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Identity Governance"
					],
					"operation": [
						"Identity Governance Identity Governance Update Identity Governance"
					]
				}
			}
		},
];
