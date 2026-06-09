import type { INodeProperties } from 'n8n-workflow';

export const educationEducationRootDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Education Education Root"
					]
				}
			},
			"options": [
				{
					"name": "Education Education Root Get Education Root",
					"value": "Education Education Root Get Education Root",
					"action": "Get education",
					"description": "Get education",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/education"
						}
					}
				},
				{
					"name": "Education Education Root Update Education Root",
					"value": "Education Education Root Update Education Root",
					"action": "Update education",
					"description": "Update education",
					"routing": {
						"request": {
							"method": "PATCH",
							"url": "=/education"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /education",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Education Education Root"
					],
					"operation": [
						"Education Education Root Get Education Root"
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
						"Education Education Root"
					],
					"operation": [
						"Education Education Root Get Education Root"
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
						"Education Education Root"
					],
					"operation": [
						"Education Education Root Get Education Root"
					]
				}
			}
		},
		{
			"displayName": "PATCH /education",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Education Education Root"
					],
					"operation": [
						"Education Education Root Update Education Root"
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
						"Education Education Root"
					],
					"operation": [
						"Education Education Root Update Education Root"
					]
				}
			}
		},
		{
			"displayName": "Classes",
			"name": "classes",
			"type": "json",
			"default": "[\n  {\n    \"assignmentCategories\": [\n      {}\n    ],\n    \"assignmentDefaults\": {},\n    \"assignmentSettings\": {},\n    \"assignments\": [\n      {\n        \"addToCalendarAction\": {},\n        \"addedStudentAction\": {},\n        \"assignTo\": {},\n        \"categories\": [\n          {}\n        ],\n        \"createdBy\": {\n          \"application\": {},\n          \"device\": {},\n          \"user\": {}\n        },\n        \"grading\": {},\n        \"instructions\": {},\n        \"lastModifiedBy\": {},\n        \"resources\": [\n          {\n            \"resource\": {\n              \"createdBy\": {},\n              \"lastModifiedBy\": {}\n            }\n          }\n        ],\n        \"rubric\": {\n          \"createdBy\": {},\n          \"description\": {},\n          \"grading\": {},\n          \"lastModifiedBy\": {},\n          \"levels\": [\n            {\n              \"description\": {},\n              \"grading\": {}\n            }\n          ],\n          \"qualities\": [\n            {\n              \"criteria\": [\n                {\n                  \"description\": {}\n                }\n              ],\n              \"description\": {}\n            }\n          ]\n        },\n        \"submissions\": [\n          {\n            \"outcomes\": [\n              {\n                \"lastModifiedBy\": {}\n              }\n            ],\n            \"reassignedBy\": {},\n            \"recipient\": {},\n            \"resources\": [\n              {\n                \"resource\": {}\n              }\n            ],\n            \"returnedBy\": {},\n            \"submittedBy\": {},\n            \"submittedResources\": [\n              {}\n            ],\n            \"unsubmittedBy\": {}\n          }\n        ]\n      }\n    ],\n    \"course\": {},\n    \"createdBy\": {},\n    \"group\": {\n      \"@odata.type\": \"#microsoft.graph.group\",\n      \"acceptedSenders\": [\n        {}\n      ],\n      \"appRoleAssignments\": [\n        {\n          \"@odata.type\": \"#microsoft.graph.appRoleAssignment\"\n        }\n      ],\n      \"assignedLabels\": [\n        {}\n      ],\n      \"assignedLicenses\": [\n        {\n          \"disabledPlans\": [\n            null\n          ]\n        }\n      ],\n      \"calendar\": {\n        \"allowedOnlineMeetingProviders\": [\n          null\n        ],\n        \"calendarPermissions\": [\n          {\n            \"allowedRoles\": [\n              null\n            ],\n            \"emailAddress\": {},\n            \"role\": {}\n          }\n        ],\n        \"calendarView\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.event\",\n            \"categories\": [\n              null\n            ],\n            \"attachments\": [\n              {}\n            ],\n            \"attendees\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.attendee\",\n                \"emailAddress\": {},\n                \"proposedNewTime\": {\n                  \"end\": {},\n                  \"start\": {}\n                },\n                \"status\": {}\n              }\n            ],\n            \"body\": {\n              \"contentType\": {}\n            },\n            \"calendar\": {},\n            \"end\": {},\n            \"extensions\": [\n              {}\n            ],\n            \"instances\": [\n              {}\n            ],\n            \"location\": {\n              \"address\": {},\n              \"coordinates\": {}\n            },\n            \"locations\": [\n              {}\n            ],\n            \"multiValueExtendedProperties\": [\n              {\n                \"value\": [\n                  null\n                ]\n              }\n            ],\n            \"onlineMeeting\": {\n              \"phones\": [\n                {}\n              ],\n              \"tollFreeNumbers\": [\n                null\n              ]\n            },\n            \"onlineMeetingProvider\": {},\n            \"organizer\": {},\n            \"recurrence\": {\n              \"pattern\": {\n                \"daysOfWeek\": [\n                  null\n                ],\n                \"firstDayOfWeek\": {}\n              },\n              \"range\": {}\n            },\n            \"responseStatus\": {},\n            \"singleValueExtendedProperties\": [\n              {}\n            ],\n            \"start\": {}\n          }\n        ],\n        \"defaultOnlineMeetingProvider\": {},\n        \"events\": [\n          {}\n        ],\n        \"multiValueExtendedProperties\": [\n          {}\n        ],\n        \"owner\": {},\n        \"singleValueExtendedProperties\": [\n          {}\n        ]\n      },\n      \"calendarView\": [\n        {}\n      ],\n      \"conversations\": [\n        {\n          \"threads\": [\n            {\n              \"ccRecipients\": [\n                {}\n              ],\n              \"posts\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.post\",\n                  \"attachments\": [\n                    {}\n                  ],\n                  \"body\": {},\n                  \"extensions\": [\n                    {}\n                  ],\n                  \"from\": {},\n                  \"inReplyTo\": {},\n                  \"multiValueExtendedProperties\": [\n                    {}\n                  ],\n                  \"newParticipants\": [\n                    {}\n                  ],\n                  \"sender\": {},\n                  \"singleValueExtendedProperties\": [\n                    {}\n                  ]\n                }\n              ],\n              \"toRecipients\": [\n                {}\n              ],\n              \"uniqueSenders\": [\n                null\n              ]\n            }\n          ],\n          \"uniqueSenders\": [\n            null\n          ]\n        }\n      ],\n      \"createdOnBehalfOf\": {},\n      \"drive\": {\n        \"@odata.type\": \"#microsoft.graph.drive\",\n        \"createdBy\": {},\n        \"createdByUser\": {\n          \"@odata.type\": \"#microsoft.graph.user\",\n          \"activities\": [\n            {\n              \"contentInfo\": {},\n              \"historyItems\": [\n                {\n                  \"activity\": {}\n                }\n              ],\n              \"status\": {},\n              \"visualElements\": {\n                \"attribution\": {},\n                \"content\": {}\n              }\n            }\n          ],\n          \"agreementAcceptances\": [\n            {}\n          ],\n          \"appRoleAssignments\": [\n            {}\n          ],\n          \"assignedLicenses\": [\n            {}\n          ],\n          \"assignedPlans\": [\n            {}\n          ],\n          \"authentication\": {\n            \"emailMethods\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.emailAuthenticationMethod\"\n              }\n            ],\n            \"fido2Methods\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.fido2AuthenticationMethod\",\n                \"attestationCertificates\": [\n                  null\n                ]\n              }\n            ],\n            \"methods\": [\n              {}\n            ],\n            \"microsoftAuthenticatorMethods\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.microsoftAuthenticatorAuthenticationMethod\",\n                \"device\": {\n                  \"@odata.type\": \"#microsoft.graph.device\",\n                  \"alternativeSecurityIds\": [\n                    {}\n                  ],\n                  \"extensions\": [\n                    {}\n                  ],\n                  \"memberOf\": [\n                    {}\n                  ],\n                  \"physicalIds\": [\n                    null\n                  ],\n                  \"registeredOwners\": [\n                    {}\n                  ],\n                  \"registeredUsers\": [\n                    {}\n                  ],\n                  \"systemLabels\": [\n                    null\n                  ],\n                  \"transitiveMemberOf\": [\n                    {}\n                  ]\n                }\n              }\n            ],\n            \"operations\": [\n              {}\n            ],\n            \"passwordMethods\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.passwordAuthenticationMethod\"\n              }\n            ],\n            \"phoneMethods\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.phoneAuthenticationMethod\"\n              }\n            ],\n            \"softwareOathMethods\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.softwareOathAuthenticationMethod\"\n              }\n            ],\n            \"temporaryAccessPassMethods\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.temporaryAccessPassAuthenticationMethod\"\n              }\n            ],\n            \"windowsHelloForBusinessMethods\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.windowsHelloForBusinessAuthenticationMethod\",\n                \"device\": {}\n              }\n            ]\n          },\n          \"authorizationInfo\": {\n            \"certificateUserIds\": [\n              null\n            ]\n          },\n          \"businessPhones\": [\n            null\n          ],\n          \"calendar\": {},\n          \"calendarGroups\": [\n            {\n              \"calendars\": [\n                {}\n              ]\n            }\n          ],\n          \"calendarView\": [\n            {}\n          ],\n          \"calendars\": [\n            {}\n          ],\n          \"chats\": [\n            {\n              \"installedApps\": [\n                {\n                  \"teamsApp\": {\n                    \"appDefinitions\": [\n                      {\n                        \"bot\": {},\n                        \"createdBy\": {}\n                      }\n                    ]\n                  },\n                  \"teamsAppDefinition\": {}\n                }\n              ],\n              \"lastMessagePreview\": {\n                \"body\": {},\n                \"eventDetail\": {},\n                \"from\": {\n                  \"@odata.type\": \"#microsoft.graph.chatMessageFromIdentitySet\"\n                }\n              },\n              \"members\": [\n                {\n                  \"roles\": [\n                    null\n                  ]\n                }\n              ],\n              \"messages\": [\n                {\n                  \"attachments\": [\n                    {}\n                  ],\n                  \"body\": {},\n                  \"channelIdentity\": {},\n                  \"eventDetail\": {},\n                  \"from\": {},\n                  \"hostedContents\": [\n                    {}\n                  ],\n                  \"mentions\": [\n                    {\n                      \"mentioned\": {\n                        \"@odata.type\": \"#microsoft.graph.chatMessageMentionedIdentitySet\",\n                        \"conversation\": {\n                          \"@odata.type\": \"#microsoft.graph.teamworkConversationIdentity\"\n                        }\n                      }\n                    }\n                  ],\n                  \"messageType\": {},\n                  \"policyViolation\": {\n                    \"policyTip\": {\n                      \"matchedConditionDescriptions\": [\n                        null\n                      ]\n                    }\n                  },\n                  \"reactions\": [\n                    {\n                      \"user\": {\n                        \"@odata.type\": \"#microsoft.graph.chatMessageReactionIdentitySet\"\n                      }\n                    }\n                  ],\n                  \"replies\": [\n                    {}\n                  ]\n                }\n              ],\n              \"onlineMeetingInfo\": {\n                \"organizer\": {\n                  \"@odata.type\": \"#microsoft.graph.teamworkUserIdentity\"\n                }\n              },\n              \"pinnedMessages\": [\n                {\n                  \"message\": {}\n                }\n              ],\n              \"tabs\": [\n                {\n                  \"configuration\": {},\n                  \"teamsApp\": {}\n                }\n              ],\n              \"viewpoint\": {}\n            }\n          ],\n          \"contactFolders\": [\n            {\n              \"childFolders\": [\n                {}\n              ],\n              \"contacts\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.contact\",\n                  \"businessAddress\": {},\n                  \"businessPhones\": [\n                    null\n                  ],\n                  \"children\": [\n                    null\n                  ],\n                  \"emailAddresses\": [\n                    {}\n                  ],\n                  \"extensions\": [\n                    {}\n                  ],\n                  \"homeAddress\": {},\n                  \"homePhones\": [\n                    null\n                  ],\n                  \"imAddresses\": [\n                    null\n                  ],\n                  \"multiValueExtendedProperties\": [\n                    {}\n                  ],\n                  \"otherAddress\": {},\n                  \"photo\": {},\n                  \"singleValueExtendedProperties\": [\n                    {}\n                  ]\n                }\n              ],\n              \"multiValueExtendedProperties\": [\n                {}\n              ],\n              \"singleValueExtendedProperties\": [\n                {}\n              ]\n            }\n          ],\n          \"contacts\": [\n            {}\n          ],\n          \"createdObjects\": [\n            {}\n          ],\n          \"deviceManagementTroubleshootingEvents\": [\n            {}\n          ],\n          \"directReports\": [\n            {}\n          ],\n          \"drive\": {},\n          \"drives\": [\n            {}\n          ],\n          \"employeeOrgData\": {},\n          \"events\": [\n            {}\n          ],\n          \"extensions\": [\n            {}\n          ],\n          \"followedSites\": [\n            {\n              \"@odata.type\": \"#microsoft.graph.site\",\n              \"analytics\": {\n                \"allTime\": {\n                  \"access\": {},\n                  \"activities\": [\n                    {\n                      \"access\": {},\n                      \"actor\": {},\n                      \"driveItem\": {\n                        \"@odata.type\": \"#microsoft.graph.driveItem\",\n                        \"analytics\": {},\n                        \"audio\": {},\n                        \"bundle\": {\n                          \"album\": {}\n                        },\n                        \"children\": [\n                          {}\n                        ],\n                        \"deleted\": {},\n                        \"file\": {\n                          \"hashes\": {}\n                        },\n                        \"fileSystemInfo\": {},\n                        \"folder\": {\n                          \"view\": {}\n                        },\n                        \"image\": {},\n                        \"listItem\": {\n                          \"@odata.type\": \"#microsoft.graph.listItem\",\n                          \"analytics\": {},\n                          \"contentType\": {},\n                          \"documentSetVersions\": [\n                            {\n                              \"@odata.type\": \"#microsoft.graph.documentSetVersion\",\n                              \"lastModifiedBy\": {},\n                              \"publication\": {},\n                              \"fields\": {},\n                              \"createdBy\": {},\n                              \"items\": [\n                                {}\n                              ]\n                            }\n                          ],\n                          \"driveItem\": {},\n                          \"fields\": {},\n                          \"sharepointIds\": {},\n                          \"versions\": [\n                            {}\n                          ]\n                        },\n                        \"location\": {},\n                        \"malware\": {},\n                        \"package\": {},\n                        \"pendingOperations\": {\n                          \"pendingContentUpdate\": {}\n                        },\n                        \"permissions\": [\n                          {\n                            \"grantedTo\": {},\n                            \"grantedToIdentities\": [\n                              {}\n                            ],\n                            \"grantedToIdentitiesV2\": [\n                              {\n                                \"@odata.type\": \"#microsoft.graph.sharePointIdentitySet\",\n                                \"group\": {},\n                                \"siteGroup\": {\n                                  \"@odata.type\": \"#microsoft.graph.sharePointIdentity\"\n                                },\n                                \"siteUser\": {}\n                              }\n                            ],\n                            \"grantedToV2\": {},\n                            \"inheritedFrom\": {\n                              \"sharepointIds\": {}\n                            },\n                            \"invitation\": {\n                              \"invitedBy\": {}\n                            },\n                            \"link\": {\n                              \"application\": {}\n                            },\n                            \"roles\": [\n                              null\n                            ]\n                          }\n                        ],\n                        \"photo\": {},\n                        \"publication\": {},\n                        \"remoteItem\": {\n                          \"createdBy\": {},\n                          \"file\": {},\n                          \"fileSystemInfo\": {},\n                          \"folder\": {},\n                          \"image\": {},\n                          \"lastModifiedBy\": {},\n                          \"package\": {},\n                          \"parentReference\": {},\n                          \"shared\": {\n                            \"owner\": {},\n                            \"sharedBy\": {}\n                          },\n                          \"sharepointIds\": {},\n                          \"specialFolder\": {},\n                          \"video\": {}\n                        },\n                        \"root\": {},\n                        \"searchResult\": {},\n                        \"shared\": {},\n                        \"sharepointIds\": {},\n                        \"specialFolder\": {},\n                        \"subscriptions\": [\n                          {}\n                        ],\n                        \"thumbnails\": [\n                          {\n                            \"large\": {},\n                            \"medium\": {},\n                            \"small\": {},\n                            \"source\": {}\n                          }\n                        ],\n                        \"versions\": [\n                          {\n                            \"@odata.type\": \"#microsoft.graph.driveItemVersion\"\n                          }\n                        ],\n                        \"video\": {},\n                        \"workbook\": {\n                          \"application\": {},\n                          \"comments\": [\n                            {\n                              \"replies\": [\n                                {}\n                              ]\n                            }\n                          ],\n                          \"functions\": {},\n                          \"names\": [\n                            {\n                              \"value\": {},\n                              \"worksheet\": {\n                                \"charts\": [\n                                  {\n                                    \"axes\": {\n                                      \"categoryAxis\": {\n                                        \"format\": {\n                                          \"font\": {},\n                                          \"line\": {}\n                                        },\n                                        \"majorGridlines\": {\n                                          \"format\": {\n                                            \"line\": {}\n                                          }\n                                        },\n                                        \"majorUnit\": {},\n                                        \"maximum\": {},\n                                        \"minimum\": {},\n                                        \"minorGridlines\": {},\n                                        \"minorUnit\": {},\n                                        \"title\": {\n                                          \"format\": {\n                                            \"font\": {}\n                                          }\n                                        }\n                                      },\n                                      \"seriesAxis\": {},\n                                      \"valueAxis\": {}\n                                    },\n                                    \"dataLabels\": {\n                                      \"format\": {\n                                        \"fill\": {},\n                                        \"font\": {}\n                                      }\n                                    },\n                                    \"format\": {\n                                      \"fill\": {},\n                                      \"font\": {}\n                                    },\n                                    \"legend\": {\n                                      \"format\": {\n                                        \"fill\": {},\n                                        \"font\": {}\n                                      }\n                                    },\n                                    \"series\": [\n                                      {\n                                        \"format\": {\n                                          \"fill\": {},\n                                          \"line\": {}\n                                        },\n                                        \"points\": [\n                                          {\n                                            \"format\": {\n                                              \"fill\": {}\n                                            },\n                                            \"value\": {}\n                                          }\n                                        ]\n                                      }\n                                    ],\n                                    \"title\": {\n                                      \"format\": {\n                                        \"fill\": {},\n                                        \"font\": {}\n                                      }\n                                    },\n                                    \"worksheet\": {}\n                                  }\n                                ],\n                                \"names\": [\n                                  {}\n                                ],\n                                \"pivotTables\": [\n                                  {\n                                    \"worksheet\": {}\n                                  }\n                                ],\n                                \"protection\": {\n                                  \"options\": {}\n                                },\n                                \"tables\": [\n                                  {\n                                    \"columns\": [\n                                      {\n                                        \"filter\": {\n                                          \"criteria\": {\n                                            \"icon\": {},\n                                            \"values\": {}\n                                          }\n                                        },\n                                        \"values\": {}\n                                      }\n                                    ],\n                                    \"rows\": [\n                                      {\n                                        \"values\": {}\n                                      }\n                                    ],\n                                    \"sort\": {\n                                      \"fields\": [\n                                        {\n                                          \"icon\": {}\n                                        }\n                                      ]\n                                    },\n                                    \"worksheet\": {}\n                                  }\n                                ]\n                              }\n                            }\n                          ],\n                          \"operations\": [\n                            {\n                              \"error\": {\n                                \"innerError\": {}\n                              }\n                            }\n                          ],\n                          \"tables\": [\n                            {}\n                          ],\n                          \"worksheets\": [\n                            {}\n                          ]\n                        }\n                      }\n                    }\n                  ],\n                  \"create\": {},\n                  \"delete\": {},\n                  \"edit\": {},\n                  \"incompleteData\": {},\n                  \"move\": {}\n                },\n                \"itemActivityStats\": [\n                  {}\n                ],\n                \"lastSevenDays\": {}\n              },\n              \"columns\": [\n                {\n                  \"boolean\": {},\n                  \"calculated\": {},\n                  \"choice\": {\n                    \"choices\": [\n                      null\n                    ]\n                  },\n                  \"contentApprovalStatus\": {},\n                  \"currency\": {},\n                  \"dateTime\": {},\n                  \"defaultValue\": {},\n                  \"geolocation\": {},\n                  \"hyperlinkOrPicture\": {},\n                  \"lookup\": {},\n                  \"number\": {},\n                  \"personOrGroup\": {},\n                  \"sourceColumn\": {},\n                  \"sourceContentType\": {},\n                  \"term\": {\n                    \"parentTerm\": {\n                      \"children\": [\n                        {}\n                      ],\n                      \"descriptions\": [\n                        {}\n                      ],\n                      \"labels\": [\n                        {}\n                      ],\n                      \"properties\": [\n                        {}\n                      ],\n                      \"relations\": [\n                        {\n                          \"fromTerm\": {},\n                          \"set\": {\n                            \"children\": [\n                              {}\n                            ],\n                            \"localizedNames\": [\n                              {}\n                            ],\n                            \"parentGroup\": {\n                              \"sets\": [\n                                {}\n                              ]\n                            },\n                            \"properties\": [\n                              {}\n                            ],\n                            \"relations\": [\n                              {}\n                            ],\n                            \"terms\": [\n                              {}\n                            ]\n                          },\n                          \"toTerm\": {}\n                        }\n                      ],\n                      \"set\": {}\n                    },\n                    \"termSet\": {}\n                  },\n                  \"text\": {},\n                  \"thumbnail\": {},\n                  \"validation\": {\n                    \"descriptions\": [\n                      {}\n                    ]\n                  }\n                }\n              ],\n              \"contentTypes\": [\n                {\n                  \"associatedHubsUrls\": [\n                    null\n                  ],\n                  \"base\": {},\n                  \"baseTypes\": [\n                    {}\n                  ],\n                  \"columnLinks\": [\n                    {}\n                  ],\n                  \"columnPositions\": [\n                    {}\n                  ],\n                  \"columns\": [\n                    {}\n                  ],\n                  \"documentSet\": {\n                    \"allowedContentTypes\": [\n                      {}\n                    ],\n                    \"defaultContents\": [\n                      {\n                        \"contentType\": {}\n                      }\n                    ],\n                    \"sharedColumns\": [\n                      {}\n                    ],\n                    \"welcomePageColumns\": [\n                      {}\n                    ]\n                  },\n                  \"documentTemplate\": {},\n                  \"inheritedFrom\": {},\n                  \"order\": {}\n                }\n              ],\n              \"drive\": {},\n              \"drives\": [\n                {}\n              ],\n              \"error\": {\n                \"details\": [\n                  {}\n                ],\n                \"innerError\": {\n                  \"details\": [\n                    {}\n                  ]\n                }\n              },\n              \"externalColumns\": [\n                {}\n              ],\n              \"items\": [\n                {}\n              ],\n              \"lists\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.list\",\n                  \"columns\": [\n                    {}\n                  ],\n                  \"contentTypes\": [\n                    {}\n                  ],\n                  \"drive\": {},\n                  \"items\": [\n                    {}\n                  ],\n                  \"list\": {},\n                  \"operations\": [\n                    {\n                      \"error\": {}\n                    }\n                  ],\n                  \"sharepointIds\": {},\n                  \"subscriptions\": [\n                    {}\n                  ],\n                  \"system\": {}\n                }\n              ],\n              \"onenote\": {\n                \"notebooks\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.notebook\",\n                    \"createdBy\": {},\n                    \"lastModifiedBy\": {},\n                    \"links\": {\n                      \"oneNoteClientUrl\": {},\n                      \"oneNoteWebUrl\": {}\n                    },\n                    \"sectionGroups\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.sectionGroup\",\n                        \"parentNotebook\": {},\n                        \"parentSectionGroup\": {},\n                        \"sectionGroups\": [\n                          {}\n                        ],\n                        \"sections\": [\n                          {\n                            \"@odata.type\": \"#microsoft.graph.onenoteSection\",\n                            \"links\": {\n                              \"oneNoteClientUrl\": {},\n                              \"oneNoteWebUrl\": {}\n                            },\n                            \"pages\": [\n                              {\n                                \"@odata.type\": \"#microsoft.graph.onenotePage\",\n                                \"links\": {\n                                  \"oneNoteClientUrl\": {},\n                                  \"oneNoteWebUrl\": {}\n                                },\n                                \"parentNotebook\": {},\n                                \"parentSection\": {},\n                                \"userTags\": [\n                                  null\n                                ]\n                              }\n                            ],\n                            \"parentNotebook\": {},\n                            \"parentSectionGroup\": {}\n                          }\n                        ]\n                      }\n                    ],\n                    \"sections\": [\n                      {}\n                    ]\n                  }\n                ],\n                \"operations\": [\n                  {\n                    \"error\": {}\n                  }\n                ],\n                \"pages\": [\n                  {}\n                ],\n                \"resources\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.onenoteResource\"\n                  }\n                ],\n                \"sectionGroups\": [\n                  {}\n                ],\n                \"sections\": [\n                  {}\n                ]\n              },\n              \"operations\": [\n                {}\n              ],\n              \"permissions\": [\n                {}\n              ],\n              \"root\": {},\n              \"sharepointIds\": {},\n              \"siteCollection\": {\n                \"root\": {}\n              },\n              \"sites\": [\n                {}\n              ],\n              \"termStore\": {\n                \"groups\": [\n                  {}\n                ],\n                \"languageTags\": [\n                  null\n                ],\n                \"sets\": [\n                  {}\n                ]\n              },\n              \"termStores\": [\n                {}\n              ]\n            }\n          ],\n          \"identities\": [\n            {}\n          ],\n          \"imAddresses\": [\n            null\n          ],\n          \"inferenceClassification\": {\n            \"overrides\": [\n              {\n                \"senderEmailAddress\": {}\n              }\n            ]\n          },\n          \"insights\": {\n            \"shared\": [\n              {\n                \"lastShared\": {\n                  \"sharedBy\": {},\n                  \"sharingReference\": {}\n                },\n                \"lastSharedMethod\": {},\n                \"resource\": {},\n                \"resourceReference\": {},\n                \"resourceVisualization\": {},\n                \"sharingHistory\": [\n                  {}\n                ]\n              }\n            ],\n            \"trending\": [\n              {\n                \"resource\": {},\n                \"resourceReference\": {},\n                \"resourceVisualization\": {}\n              }\n            ],\n            \"used\": [\n              {\n                \"lastUsed\": {},\n                \"resource\": {},\n                \"resourceReference\": {},\n                \"resourceVisualization\": {}\n              }\n            ]\n          },\n          \"interests\": [\n            null\n          ],\n          \"joinedTeams\": [\n            {\n              \"allChannels\": [\n                {\n                  \"filesFolder\": {},\n                  \"members\": [\n                    {}\n                  ],\n                  \"messages\": [\n                    {}\n                  ],\n                  \"sharedWithTeams\": [\n                    {\n                      \"team\": {},\n                      \"allowedMembers\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"tabs\": [\n                    {}\n                  ]\n                }\n              ],\n              \"channels\": [\n                {}\n              ],\n              \"funSettings\": {},\n              \"group\": {},\n              \"guestSettings\": {},\n              \"incomingChannels\": [\n                {}\n              ],\n              \"installedApps\": [\n                {}\n              ],\n              \"memberSettings\": {},\n              \"members\": [\n                {}\n              ],\n              \"messagingSettings\": {},\n              \"operations\": [\n                {\n                  \"error\": {}\n                }\n              ],\n              \"photo\": {},\n              \"primaryChannel\": {},\n              \"schedule\": {\n                \"offerShiftRequests\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.offerShiftRequest\",\n                    \"lastModifiedBy\": {}\n                  }\n                ],\n                \"openShiftChangeRequests\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.openShiftChangeRequest\"\n                  }\n                ],\n                \"openShifts\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.openShift\",\n                    \"draftOpenShift\": {\n                      \"@odata.type\": \"#microsoft.graph.openShiftItem\",\n                      \"activities\": [\n                        {\n                          \"theme\": {}\n                        }\n                      ]\n                    },\n                    \"sharedOpenShift\": {}\n                  }\n                ],\n                \"provisionStatus\": {},\n                \"schedulingGroups\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.schedulingGroup\",\n                    \"userIds\": [\n                      null\n                    ]\n                  }\n                ],\n                \"shifts\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.shift\",\n                    \"draftShift\": {},\n                    \"sharedShift\": {}\n                  }\n                ],\n                \"swapShiftsChangeRequests\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.swapShiftsChangeRequest\"\n                  }\n                ],\n                \"timeOffReasons\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.timeOffReason\"\n                  }\n                ],\n                \"timeOffRequests\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.timeOffRequest\"\n                  }\n                ],\n                \"timesOff\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.timeOff\",\n                    \"draftTimeOff\": {},\n                    \"sharedTimeOff\": {}\n                  }\n                ],\n                \"workforceIntegrationIds\": [\n                  null\n                ]\n              },\n              \"summary\": {},\n              \"tags\": [\n                {\n                  \"members\": [\n                    {}\n                  ]\n                }\n              ],\n              \"template\": {}\n            }\n          ],\n          \"licenseAssignmentStates\": [\n            {\n              \"disabledPlans\": [\n                null\n              ]\n            }\n          ],\n          \"licenseDetails\": [\n            {\n              \"servicePlans\": [\n                {}\n              ]\n            }\n          ],\n          \"mailFolders\": [\n            {\n              \"childFolders\": [\n                {}\n              ],\n              \"messageRules\": [\n                {\n                  \"actions\": {\n                    \"assignCategories\": [\n                      null\n                    ],\n                    \"forwardAsAttachmentTo\": [\n                      {}\n                    ],\n                    \"forwardTo\": [\n                      {}\n                    ],\n                    \"markImportance\": {},\n                    \"redirectTo\": [\n                      {}\n                    ]\n                  },\n                  \"conditions\": {\n                    \"bodyContains\": [\n                      null\n                    ],\n                    \"bodyOrSubjectContains\": [\n                      null\n                    ],\n                    \"categories\": [\n                      null\n                    ],\n                    \"fromAddresses\": [\n                      {}\n                    ],\n                    \"headerContains\": [\n                      null\n                    ],\n                    \"importance\": {},\n                    \"recipientContains\": [\n                      null\n                    ],\n                    \"senderContains\": [\n                      null\n                    ],\n                    \"sensitivity\": {},\n                    \"sentToAddresses\": [\n                      {}\n                    ],\n                    \"subjectContains\": [\n                      null\n                    ],\n                    \"withinSizeRange\": {}\n                  },\n                  \"exceptions\": {}\n                }\n              ],\n              \"messages\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.message\",\n                  \"attachments\": [\n                    {}\n                  ],\n                  \"bccRecipients\": [\n                    {}\n                  ],\n                  \"body\": {},\n                  \"ccRecipients\": [\n                    {}\n                  ],\n                  \"extensions\": [\n                    {}\n                  ],\n                  \"flag\": {\n                    \"completedDateTime\": {},\n                    \"dueDateTime\": {},\n                    \"startDateTime\": {}\n                  },\n                  \"from\": {},\n                  \"importance\": {},\n                  \"inferenceClassification\": {},\n                  \"internetMessageHeaders\": [\n                    {}\n                  ],\n                  \"multiValueExtendedProperties\": [\n                    {}\n                  ],\n                  \"replyTo\": [\n                    {}\n                  ],\n                  \"sender\": {},\n                  \"singleValueExtendedProperties\": [\n                    {}\n                  ],\n                  \"toRecipients\": [\n                    {}\n                  ],\n                  \"uniqueBody\": {}\n                }\n              ],\n              \"multiValueExtendedProperties\": [\n                {}\n              ],\n              \"singleValueExtendedProperties\": [\n                {}\n              ]\n            }\n          ],\n          \"mailboxSettings\": {\n            \"automaticRepliesSetting\": {\n              \"scheduledEndDateTime\": {},\n              \"scheduledStartDateTime\": {}\n            },\n            \"language\": {},\n            \"workingHours\": {\n              \"daysOfWeek\": [\n                {}\n              ],\n              \"timeZone\": {}\n            }\n          },\n          \"managedAppRegistrations\": [\n            {\n              \"appIdentifier\": {},\n              \"appliedPolicies\": [\n                {}\n              ],\n              \"flaggedReasons\": [\n                null\n              ],\n              \"intendedPolicies\": [\n                {}\n              ],\n              \"operations\": [\n                {}\n              ]\n            }\n          ],\n          \"managedDevices\": [\n            {\n              \"configurationManagerClientEnabledFeatures\": {},\n              \"deviceActionResults\": [\n                {}\n              ],\n              \"deviceCategory\": {},\n              \"deviceCompliancePolicyStates\": [\n                {\n                  \"settingStates\": [\n                    {\n                      \"sources\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"state\": {}\n                }\n              ],\n              \"deviceConfigurationStates\": [\n                {\n                  \"platformType\": {},\n                  \"settingStates\": [\n                    {\n                      \"sources\": [\n                        {}\n                      ],\n                      \"state\": {}\n                    }\n                  ],\n                  \"state\": {}\n                }\n              ],\n              \"deviceHealthAttestationState\": {},\n              \"users\": [\n                {}\n              ]\n            }\n          ],\n          \"manager\": {},\n          \"memberOf\": [\n            {}\n          ],\n          \"messages\": [\n            {}\n          ],\n          \"oauth2PermissionGrants\": [\n            {}\n          ],\n          \"onPremisesExtensionAttributes\": {},\n          \"onPremisesProvisioningErrors\": [\n            {}\n          ],\n          \"onenote\": {},\n          \"onlineMeetings\": [\n            {\n              \"attendanceReports\": [\n                {\n                  \"attendanceRecords\": [\n                    {\n                      \"attendanceIntervals\": [\n                        {}\n                      ],\n                      \"identity\": {}\n                    }\n                  ]\n                }\n              ],\n              \"audioConferencing\": {\n                \"tollFreeNumbers\": [\n                  null\n                ],\n                \"tollNumbers\": [\n                  null\n                ]\n              },\n              \"broadcastSettings\": {\n                \"captions\": {\n                  \"translationLanguages\": [\n                    null\n                  ]\n                }\n              },\n              \"chatInfo\": {},\n              \"joinInformation\": {},\n              \"joinMeetingIdSettings\": {},\n              \"lobbyBypassSettings\": {},\n              \"participants\": {\n                \"attendees\": [\n                  {\n                    \"identity\": {}\n                  }\n                ],\n                \"organizer\": {}\n              }\n            }\n          ],\n          \"otherMails\": [\n            null\n          ],\n          \"outlook\": {\n            \"masterCategories\": [\n              {}\n            ]\n          },\n          \"ownedDevices\": [\n            {}\n          ],\n          \"ownedObjects\": [\n            {}\n          ],\n          \"passwordProfile\": {},\n          \"pastProjects\": [\n            null\n          ],\n          \"people\": [\n            {\n              \"personType\": {},\n              \"phones\": [\n                {}\n              ],\n              \"postalAddresses\": [\n                {}\n              ],\n              \"scoredEmailAddresses\": [\n                {}\n              ],\n              \"websites\": [\n                {}\n              ]\n            }\n          ],\n          \"photo\": {},\n          \"photos\": [\n            {}\n          ],\n          \"planner\": {\n            \"plans\": [\n              {\n                \"buckets\": [\n                  {\n                    \"tasks\": [\n                      {\n                        \"appliedCategories\": {},\n                        \"assignedToTaskBoardFormat\": {\n                          \"orderHintsByAssignee\": {}\n                        },\n                        \"assignments\": {},\n                        \"bucketTaskBoardFormat\": {},\n                        \"completedBy\": {},\n                        \"createdBy\": {},\n                        \"details\": {\n                          \"checklist\": {},\n                          \"references\": {}\n                        },\n                        \"previewType\": {},\n                        \"progressTaskBoardFormat\": {}\n                      }\n                    ]\n                  }\n                ],\n                \"container\": {},\n                \"createdBy\": {},\n                \"details\": {\n                  \"categoryDescriptions\": {},\n                  \"sharedWith\": {}\n                },\n                \"tasks\": [\n                  {}\n                ]\n              }\n            ],\n            \"tasks\": [\n              {}\n            ]\n          },\n          \"presence\": {},\n          \"provisionedPlans\": [\n            {}\n          ],\n          \"proxyAddresses\": [\n            null\n          ],\n          \"registeredDevices\": [\n            {}\n          ],\n          \"responsibilities\": [\n            null\n          ],\n          \"schools\": [\n            null\n          ],\n          \"scopedRoleMemberOf\": [\n            {\n              \"roleMemberInfo\": {}\n            }\n          ],\n          \"settings\": {\n            \"shiftPreferences\": {\n              \"@odata.type\": \"#microsoft.graph.shiftPreferences\",\n              \"availability\": [\n                {\n                  \"recurrence\": {},\n                  \"timeSlots\": [\n                    {}\n                  ]\n                }\n              ]\n            }\n          },\n          \"skills\": [\n            null\n          ],\n          \"teamwork\": {\n            \"associatedTeams\": [\n              {}\n            ],\n            \"installedApps\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.userScopeTeamsAppInstallation\",\n                \"chat\": {}\n              }\n            ]\n          },\n          \"todo\": {\n            \"lists\": [\n              {\n                \"extensions\": [\n                  {}\n                ],\n                \"tasks\": [\n                  {\n                    \"attachmentSessions\": [\n                      {\n                        \"nextExpectedRanges\": [\n                          null\n                        ]\n                      }\n                    ],\n                    \"attachments\": [\n                      {}\n                    ],\n                    \"body\": {},\n                    \"categories\": [\n                      null\n                    ],\n                    \"checklistItems\": [\n                      {}\n                    ],\n                    \"completedDateTime\": {},\n                    \"dueDateTime\": {},\n                    \"extensions\": [\n                      {}\n                    ],\n                    \"importance\": {},\n                    \"linkedResources\": [\n                      {}\n                    ],\n                    \"recurrence\": {},\n                    \"reminderDateTime\": {},\n                    \"startDateTime\": {}\n                  }\n                ]\n              }\n            ]\n          },\n          \"transitiveMemberOf\": [\n            {}\n          ]\n        },\n        \"lastModifiedBy\": {},\n        \"lastModifiedByUser\": {},\n        \"parentReference\": {},\n        \"bundles\": [\n          {}\n        ],\n        \"following\": [\n          {}\n        ],\n        \"items\": [\n          {}\n        ],\n        \"list\": {},\n        \"owner\": {},\n        \"quota\": {\n          \"storagePlanInformation\": {}\n        },\n        \"root\": {},\n        \"sharePointIds\": {},\n        \"special\": [\n          {}\n        ],\n        \"system\": {}\n      },\n      \"drives\": [\n        {}\n      ],\n      \"events\": [\n        {}\n      ],\n      \"extensions\": [\n        {}\n      ],\n      \"groupLifecyclePolicies\": [\n        {}\n      ],\n      \"groupTypes\": [\n        null\n      ],\n      \"licenseProcessingState\": {},\n      \"memberOf\": [\n        {}\n      ],\n      \"members\": [\n        {}\n      ],\n      \"membersWithLicenseErrors\": [\n        {}\n      ],\n      \"onPremisesProvisioningErrors\": [\n        {}\n      ],\n      \"onenote\": {},\n      \"owners\": [\n        {}\n      ],\n      \"permissionGrants\": [\n        {\n          \"@odata.type\": \"#microsoft.graph.resourceSpecificPermissionGrant\"\n        }\n      ],\n      \"photo\": {},\n      \"photos\": [\n        {}\n      ],\n      \"planner\": {\n        \"plans\": [\n          {}\n        ]\n      },\n      \"proxyAddresses\": [\n        null\n      ],\n      \"rejectedSenders\": [\n        {}\n      ],\n      \"settings\": [\n        {\n          \"values\": [\n            {}\n          ]\n        }\n      ],\n      \"sites\": [\n        {}\n      ],\n      \"team\": {},\n      \"threads\": [\n        {}\n      ],\n      \"transitiveMemberOf\": [\n        {}\n      ],\n      \"transitiveMembers\": [\n        {}\n      ]\n    },\n    \"members\": [\n      {\n        \"assignedLicenses\": [\n          {}\n        ],\n        \"assignedPlans\": [\n          {}\n        ],\n        \"assignments\": [\n          {}\n        ],\n        \"businessPhones\": [\n          null\n        ],\n        \"classes\": [\n          {}\n        ],\n        \"createdBy\": {},\n        \"externalSource\": {},\n        \"mailingAddress\": {},\n        \"onPremisesInfo\": {},\n        \"passwordProfile\": {},\n        \"provisionedPlans\": [\n          {}\n        ],\n        \"relatedContacts\": [\n          {}\n        ],\n        \"residenceAddress\": {},\n        \"rubrics\": [\n          {}\n        ],\n        \"schools\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.educationSchool\",\n            \"externalSource\": {},\n            \"address\": {},\n            \"administrativeUnit\": {\n              \"@odata.type\": \"#microsoft.graph.administrativeUnit\",\n              \"extensions\": [\n                {}\n              ],\n              \"members\": [\n                {}\n              ],\n              \"scopedRoleMembers\": [\n                {}\n              ]\n            },\n            \"classes\": [\n              {}\n            ],\n            \"createdBy\": {},\n            \"users\": [\n              {}\n            ]\n          }\n        ],\n        \"student\": {},\n        \"taughtClasses\": [\n          {}\n        ],\n        \"teacher\": {},\n        \"user\": {}\n      }\n    ],\n    \"schools\": [\n      {}\n    ],\n    \"teachers\": [\n      {}\n    ],\n    \"term\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "classes",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Education Education Root"
					],
					"operation": [
						"Education Education Root Update Education Root"
					]
				}
			}
		},
		{
			"displayName": "Me",
			"name": "me",
			"type": "string",
			"default": {
				"assignedLicenses": [
					{
						"disabledPlans": [
							null
						]
					}
				],
				"assignedPlans": [
					{}
				],
				"assignments": [
					{
						"assignTo": {},
						"categories": [
							{}
						],
						"createdBy": {
							"application": {},
							"device": {},
							"user": {}
						},
						"grading": {},
						"instructions": {},
						"lastModifiedBy": {},
						"resources": [
							{
								"resource": {
									"createdBy": {},
									"lastModifiedBy": {}
								}
							}
						],
						"rubric": {
							"createdBy": {},
							"description": {},
							"grading": {},
							"lastModifiedBy": {},
							"levels": [
								{
									"description": {},
									"grading": {}
								}
							],
							"qualities": [
								{
									"criteria": [
										{
											"description": {}
										}
									],
									"description": {}
								}
							]
						},
						"submissions": [
							{
								"outcomes": [
									{
										"lastModifiedBy": {}
									}
								],
								"reassignedBy": {},
								"recipient": {},
								"resources": [
									{
										"resource": {}
									}
								],
								"returnedBy": {},
								"submittedBy": {},
								"submittedResources": [
									{}
								],
								"unsubmittedBy": {}
							}
						]
					}
				],
				"businessPhones": [
					null
				],
				"classes": [
					{
						"assignmentCategories": [
							{}
						],
						"assignmentDefaults": {
							"addToCalendarAction": {},
							"addedStudentAction": {}
						},
						"assignmentSettings": {},
						"assignments": [
							{}
						],
						"course": {},
						"createdBy": {},
						"group": {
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
								{}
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
										"body": {
											"contentType": {}
										},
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
										"recurrence": {
											"pattern": {
												"daysOfWeek": [
													null
												],
												"firstDayOfWeek": {}
											},
											"range": {}
										},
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
								"createdBy": {},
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
						},
						"members": [
							{
								"assignedLicenses": [
									{}
								],
								"assignedPlans": [
									{}
								],
								"assignments": [
									{}
								],
								"businessPhones": [
									null
								],
								"classes": [
									{}
								],
								"createdBy": {},
								"externalSource": {},
								"mailingAddress": {},
								"onPremisesInfo": {},
								"passwordProfile": {},
								"provisionedPlans": [
									{}
								],
								"relatedContacts": [
									{}
								],
								"residenceAddress": {},
								"rubrics": [
									{}
								],
								"schools": [
									{
										"@odata.type": "#microsoft.graph.educationSchool",
										"externalSource": {},
										"address": {},
										"administrativeUnit": {
											"@odata.type": "#microsoft.graph.administrativeUnit",
											"extensions": [
												{}
											],
											"members": [
												{}
											],
											"scopedRoleMembers": [
												{}
											]
										},
										"classes": [
											{}
										],
										"createdBy": {},
										"users": [
											{}
										]
									}
								],
								"student": {},
								"taughtClasses": [
									{}
								],
								"teacher": {},
								"user": {}
							}
						],
						"schools": [
							{}
						],
						"teachers": [
							{}
						],
						"term": {}
					}
				],
				"createdBy": {},
				"externalSource": {},
				"mailingAddress": {},
				"onPremisesInfo": {},
				"passwordProfile": {},
				"primaryRole": {},
				"provisionedPlans": [
					{}
				],
				"relatedContacts": [
					{}
				],
				"residenceAddress": {},
				"rubrics": [
					{}
				],
				"schools": [
					{}
				],
				"student": {},
				"taughtClasses": [
					{}
				],
				"teacher": {},
				"user": {}
			},
			"routing": {
				"send": {
					"property": "me",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Education Education Root"
					],
					"operation": [
						"Education Education Root Update Education Root"
					]
				}
			}
		},
		{
			"displayName": "Schools",
			"name": "schools",
			"type": "json",
			"default": "[\n  {\n    \"@odata.type\": \"#microsoft.graph.educationSchool\",\n    \"address\": {},\n    \"administrativeUnit\": {\n      \"@odata.type\": \"#microsoft.graph.administrativeUnit\",\n      \"extensions\": [\n        {}\n      ],\n      \"members\": [\n        {}\n      ],\n      \"scopedRoleMembers\": [\n        {\n          \"roleMemberInfo\": {}\n        }\n      ]\n    },\n    \"classes\": [\n      {\n        \"assignmentCategories\": [\n          {}\n        ],\n        \"assignmentDefaults\": {},\n        \"assignmentSettings\": {},\n        \"assignments\": [\n          {\n            \"addToCalendarAction\": {},\n            \"addedStudentAction\": {},\n            \"assignTo\": {},\n            \"categories\": [\n              {}\n            ],\n            \"createdBy\": {\n              \"application\": {},\n              \"device\": {},\n              \"user\": {}\n            },\n            \"grading\": {},\n            \"instructions\": {},\n            \"lastModifiedBy\": {},\n            \"resources\": [\n              {\n                \"resource\": {\n                  \"createdBy\": {},\n                  \"lastModifiedBy\": {}\n                }\n              }\n            ],\n            \"rubric\": {\n              \"createdBy\": {},\n              \"description\": {},\n              \"grading\": {},\n              \"lastModifiedBy\": {},\n              \"levels\": [\n                {\n                  \"description\": {},\n                  \"grading\": {}\n                }\n              ],\n              \"qualities\": [\n                {\n                  \"criteria\": [\n                    {\n                      \"description\": {}\n                    }\n                  ],\n                  \"description\": {}\n                }\n              ]\n            },\n            \"submissions\": [\n              {\n                \"outcomes\": [\n                  {\n                    \"lastModifiedBy\": {}\n                  }\n                ],\n                \"reassignedBy\": {},\n                \"recipient\": {},\n                \"resources\": [\n                  {\n                    \"resource\": {}\n                  }\n                ],\n                \"returnedBy\": {},\n                \"submittedBy\": {},\n                \"submittedResources\": [\n                  {}\n                ],\n                \"unsubmittedBy\": {}\n              }\n            ]\n          }\n        ],\n        \"course\": {},\n        \"createdBy\": {},\n        \"externalSource\": {},\n        \"group\": {\n          \"@odata.type\": \"#microsoft.graph.group\",\n          \"acceptedSenders\": [\n            {}\n          ],\n          \"appRoleAssignments\": [\n            {\n              \"@odata.type\": \"#microsoft.graph.appRoleAssignment\"\n            }\n          ],\n          \"assignedLabels\": [\n            {}\n          ],\n          \"assignedLicenses\": [\n            {\n              \"disabledPlans\": [\n                null\n              ]\n            }\n          ],\n          \"calendar\": {\n            \"allowedOnlineMeetingProviders\": [\n              null\n            ],\n            \"calendarPermissions\": [\n              {\n                \"allowedRoles\": [\n                  null\n                ],\n                \"emailAddress\": {},\n                \"role\": {}\n              }\n            ],\n            \"calendarView\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.event\",\n                \"categories\": [\n                  null\n                ],\n                \"attachments\": [\n                  {}\n                ],\n                \"attendees\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.attendee\",\n                    \"emailAddress\": {},\n                    \"proposedNewTime\": {\n                      \"end\": {},\n                      \"start\": {}\n                    },\n                    \"status\": {}\n                  }\n                ],\n                \"body\": {\n                  \"contentType\": {}\n                },\n                \"calendar\": {},\n                \"end\": {},\n                \"extensions\": [\n                  {}\n                ],\n                \"instances\": [\n                  {}\n                ],\n                \"location\": {\n                  \"address\": {},\n                  \"coordinates\": {}\n                },\n                \"locations\": [\n                  {}\n                ],\n                \"multiValueExtendedProperties\": [\n                  {\n                    \"value\": [\n                      null\n                    ]\n                  }\n                ],\n                \"onlineMeeting\": {\n                  \"phones\": [\n                    {}\n                  ],\n                  \"tollFreeNumbers\": [\n                    null\n                  ]\n                },\n                \"onlineMeetingProvider\": {},\n                \"organizer\": {},\n                \"recurrence\": {\n                  \"pattern\": {\n                    \"daysOfWeek\": [\n                      null\n                    ],\n                    \"firstDayOfWeek\": {}\n                  },\n                  \"range\": {}\n                },\n                \"responseStatus\": {},\n                \"singleValueExtendedProperties\": [\n                  {}\n                ],\n                \"start\": {}\n              }\n            ],\n            \"defaultOnlineMeetingProvider\": {},\n            \"events\": [\n              {}\n            ],\n            \"multiValueExtendedProperties\": [\n              {}\n            ],\n            \"owner\": {},\n            \"singleValueExtendedProperties\": [\n              {}\n            ]\n          },\n          \"calendarView\": [\n            {}\n          ],\n          \"conversations\": [\n            {\n              \"threads\": [\n                {\n                  \"ccRecipients\": [\n                    {}\n                  ],\n                  \"posts\": [\n                    {\n                      \"@odata.type\": \"#microsoft.graph.post\",\n                      \"attachments\": [\n                        {}\n                      ],\n                      \"body\": {},\n                      \"extensions\": [\n                        {}\n                      ],\n                      \"from\": {},\n                      \"inReplyTo\": {},\n                      \"multiValueExtendedProperties\": [\n                        {}\n                      ],\n                      \"newParticipants\": [\n                        {}\n                      ],\n                      \"sender\": {},\n                      \"singleValueExtendedProperties\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"toRecipients\": [\n                    {}\n                  ],\n                  \"uniqueSenders\": [\n                    null\n                  ]\n                }\n              ],\n              \"uniqueSenders\": [\n                null\n              ]\n            }\n          ],\n          \"createdOnBehalfOf\": {},\n          \"drive\": {\n            \"@odata.type\": \"#microsoft.graph.drive\",\n            \"createdBy\": {},\n            \"createdByUser\": {\n              \"@odata.type\": \"#microsoft.graph.user\",\n              \"activities\": [\n                {\n                  \"contentInfo\": {},\n                  \"historyItems\": [\n                    {\n                      \"activity\": {}\n                    }\n                  ],\n                  \"status\": {},\n                  \"visualElements\": {\n                    \"attribution\": {},\n                    \"content\": {}\n                  }\n                }\n              ],\n              \"agreementAcceptances\": [\n                {}\n              ],\n              \"appRoleAssignments\": [\n                {}\n              ],\n              \"assignedLicenses\": [\n                {}\n              ],\n              \"assignedPlans\": [\n                {}\n              ],\n              \"authentication\": {\n                \"emailMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.emailAuthenticationMethod\"\n                  }\n                ],\n                \"fido2Methods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.fido2AuthenticationMethod\",\n                    \"attestationCertificates\": [\n                      null\n                    ]\n                  }\n                ],\n                \"methods\": [\n                  {}\n                ],\n                \"microsoftAuthenticatorMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.microsoftAuthenticatorAuthenticationMethod\",\n                    \"device\": {\n                      \"@odata.type\": \"#microsoft.graph.device\",\n                      \"alternativeSecurityIds\": [\n                        {}\n                      ],\n                      \"extensions\": [\n                        {}\n                      ],\n                      \"memberOf\": [\n                        {}\n                      ],\n                      \"physicalIds\": [\n                        null\n                      ],\n                      \"registeredOwners\": [\n                        {}\n                      ],\n                      \"registeredUsers\": [\n                        {}\n                      ],\n                      \"systemLabels\": [\n                        null\n                      ],\n                      \"transitiveMemberOf\": [\n                        {}\n                      ]\n                    }\n                  }\n                ],\n                \"operations\": [\n                  {}\n                ],\n                \"passwordMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.passwordAuthenticationMethod\"\n                  }\n                ],\n                \"phoneMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.phoneAuthenticationMethod\"\n                  }\n                ],\n                \"softwareOathMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.softwareOathAuthenticationMethod\"\n                  }\n                ],\n                \"temporaryAccessPassMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.temporaryAccessPassAuthenticationMethod\"\n                  }\n                ],\n                \"windowsHelloForBusinessMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.windowsHelloForBusinessAuthenticationMethod\",\n                    \"device\": {}\n                  }\n                ]\n              },\n              \"authorizationInfo\": {\n                \"certificateUserIds\": [\n                  null\n                ]\n              },\n              \"businessPhones\": [\n                null\n              ],\n              \"calendar\": {},\n              \"calendarGroups\": [\n                {\n                  \"calendars\": [\n                    {}\n                  ]\n                }\n              ],\n              \"calendarView\": [\n                {}\n              ],\n              \"calendars\": [\n                {}\n              ],\n              \"chats\": [\n                {\n                  \"installedApps\": [\n                    {\n                      \"teamsApp\": {\n                        \"appDefinitions\": [\n                          {\n                            \"bot\": {},\n                            \"createdBy\": {}\n                          }\n                        ]\n                      },\n                      \"teamsAppDefinition\": {}\n                    }\n                  ],\n                  \"lastMessagePreview\": {\n                    \"body\": {},\n                    \"eventDetail\": {},\n                    \"from\": {\n                      \"@odata.type\": \"#microsoft.graph.chatMessageFromIdentitySet\"\n                    }\n                  },\n                  \"members\": [\n                    {\n                      \"roles\": [\n                        null\n                      ]\n                    }\n                  ],\n                  \"messages\": [\n                    {\n                      \"attachments\": [\n                        {}\n                      ],\n                      \"body\": {},\n                      \"channelIdentity\": {},\n                      \"eventDetail\": {},\n                      \"from\": {},\n                      \"hostedContents\": [\n                        {}\n                      ],\n                      \"mentions\": [\n                        {\n                          \"mentioned\": {\n                            \"@odata.type\": \"#microsoft.graph.chatMessageMentionedIdentitySet\",\n                            \"conversation\": {\n                              \"@odata.type\": \"#microsoft.graph.teamworkConversationIdentity\"\n                            }\n                          }\n                        }\n                      ],\n                      \"messageType\": {},\n                      \"policyViolation\": {\n                        \"policyTip\": {\n                          \"matchedConditionDescriptions\": [\n                            null\n                          ]\n                        }\n                      },\n                      \"reactions\": [\n                        {\n                          \"user\": {\n                            \"@odata.type\": \"#microsoft.graph.chatMessageReactionIdentitySet\"\n                          }\n                        }\n                      ],\n                      \"replies\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"onlineMeetingInfo\": {\n                    \"organizer\": {\n                      \"@odata.type\": \"#microsoft.graph.teamworkUserIdentity\"\n                    }\n                  },\n                  \"pinnedMessages\": [\n                    {\n                      \"message\": {}\n                    }\n                  ],\n                  \"tabs\": [\n                    {\n                      \"configuration\": {},\n                      \"teamsApp\": {}\n                    }\n                  ],\n                  \"viewpoint\": {}\n                }\n              ],\n              \"contactFolders\": [\n                {\n                  \"childFolders\": [\n                    {}\n                  ],\n                  \"contacts\": [\n                    {\n                      \"@odata.type\": \"#microsoft.graph.contact\",\n                      \"businessAddress\": {},\n                      \"businessPhones\": [\n                        null\n                      ],\n                      \"children\": [\n                        null\n                      ],\n                      \"emailAddresses\": [\n                        {}\n                      ],\n                      \"extensions\": [\n                        {}\n                      ],\n                      \"homeAddress\": {},\n                      \"homePhones\": [\n                        null\n                      ],\n                      \"imAddresses\": [\n                        null\n                      ],\n                      \"multiValueExtendedProperties\": [\n                        {}\n                      ],\n                      \"otherAddress\": {},\n                      \"photo\": {},\n                      \"singleValueExtendedProperties\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"multiValueExtendedProperties\": [\n                    {}\n                  ],\n                  \"singleValueExtendedProperties\": [\n                    {}\n                  ]\n                }\n              ],\n              \"contacts\": [\n                {}\n              ],\n              \"createdObjects\": [\n                {}\n              ],\n              \"deviceManagementTroubleshootingEvents\": [\n                {}\n              ],\n              \"directReports\": [\n                {}\n              ],\n              \"drive\": {},\n              \"drives\": [\n                {}\n              ],\n              \"employeeOrgData\": {},\n              \"events\": [\n                {}\n              ],\n              \"extensions\": [\n                {}\n              ],\n              \"followedSites\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.site\",\n                  \"analytics\": {\n                    \"allTime\": {\n                      \"access\": {},\n                      \"activities\": [\n                        {\n                          \"access\": {},\n                          \"actor\": {},\n                          \"driveItem\": {\n                            \"@odata.type\": \"#microsoft.graph.driveItem\",\n                            \"analytics\": {},\n                            \"audio\": {},\n                            \"bundle\": {\n                              \"album\": {}\n                            },\n                            \"children\": [\n                              {}\n                            ],\n                            \"deleted\": {},\n                            \"file\": {\n                              \"hashes\": {}\n                            },\n                            \"fileSystemInfo\": {},\n                            \"folder\": {\n                              \"view\": {}\n                            },\n                            \"image\": {},\n                            \"listItem\": {\n                              \"@odata.type\": \"#microsoft.graph.listItem\",\n                              \"analytics\": {},\n                              \"contentType\": {},\n                              \"documentSetVersions\": [\n                                {\n                                  \"@odata.type\": \"#microsoft.graph.documentSetVersion\",\n                                  \"lastModifiedBy\": {},\n                                  \"publication\": {},\n                                  \"fields\": {},\n                                  \"createdBy\": {},\n                                  \"items\": [\n                                    {}\n                                  ]\n                                }\n                              ],\n                              \"driveItem\": {},\n                              \"fields\": {},\n                              \"sharepointIds\": {},\n                              \"versions\": [\n                                {}\n                              ]\n                            },\n                            \"location\": {},\n                            \"malware\": {},\n                            \"package\": {},\n                            \"pendingOperations\": {\n                              \"pendingContentUpdate\": {}\n                            },\n                            \"permissions\": [\n                              {\n                                \"grantedTo\": {},\n                                \"grantedToIdentities\": [\n                                  {}\n                                ],\n                                \"grantedToIdentitiesV2\": [\n                                  {\n                                    \"@odata.type\": \"#microsoft.graph.sharePointIdentitySet\",\n                                    \"group\": {},\n                                    \"siteGroup\": {\n                                      \"@odata.type\": \"#microsoft.graph.sharePointIdentity\"\n                                    },\n                                    \"siteUser\": {}\n                                  }\n                                ],\n                                \"grantedToV2\": {},\n                                \"inheritedFrom\": {\n                                  \"sharepointIds\": {}\n                                },\n                                \"invitation\": {\n                                  \"invitedBy\": {}\n                                },\n                                \"link\": {\n                                  \"application\": {}\n                                },\n                                \"roles\": [\n                                  null\n                                ]\n                              }\n                            ],\n                            \"photo\": {},\n                            \"publication\": {},\n                            \"remoteItem\": {\n                              \"createdBy\": {},\n                              \"file\": {},\n                              \"fileSystemInfo\": {},\n                              \"folder\": {},\n                              \"image\": {},\n                              \"lastModifiedBy\": {},\n                              \"package\": {},\n                              \"parentReference\": {},\n                              \"shared\": {\n                                \"owner\": {},\n                                \"sharedBy\": {}\n                              },\n                              \"sharepointIds\": {},\n                              \"specialFolder\": {},\n                              \"video\": {}\n                            },\n                            \"root\": {},\n                            \"searchResult\": {},\n                            \"shared\": {},\n                            \"sharepointIds\": {},\n                            \"specialFolder\": {},\n                            \"subscriptions\": [\n                              {}\n                            ],\n                            \"thumbnails\": [\n                              {\n                                \"large\": {},\n                                \"medium\": {},\n                                \"small\": {},\n                                \"source\": {}\n                              }\n                            ],\n                            \"versions\": [\n                              {\n                                \"@odata.type\": \"#microsoft.graph.driveItemVersion\"\n                              }\n                            ],\n                            \"video\": {},\n                            \"workbook\": {\n                              \"application\": {},\n                              \"comments\": [\n                                {\n                                  \"replies\": [\n                                    {}\n                                  ]\n                                }\n                              ],\n                              \"functions\": {},\n                              \"names\": [\n                                {\n                                  \"value\": {},\n                                  \"worksheet\": {\n                                    \"charts\": [\n                                      {\n                                        \"axes\": {\n                                          \"categoryAxis\": {\n                                            \"format\": {\n                                              \"font\": {},\n                                              \"line\": {}\n                                            },\n                                            \"majorGridlines\": {\n                                              \"format\": {\n                                                \"line\": {}\n                                              }\n                                            },\n                                            \"majorUnit\": {},\n                                            \"maximum\": {},\n                                            \"minimum\": {},\n                                            \"minorGridlines\": {},\n                                            \"minorUnit\": {},\n                                            \"title\": {\n                                              \"format\": {\n                                                \"font\": {}\n                                              }\n                                            }\n                                          },\n                                          \"seriesAxis\": {},\n                                          \"valueAxis\": {}\n                                        },\n                                        \"dataLabels\": {\n                                          \"format\": {\n                                            \"fill\": {},\n                                            \"font\": {}\n                                          }\n                                        },\n                                        \"format\": {\n                                          \"fill\": {},\n                                          \"font\": {}\n                                        },\n                                        \"legend\": {\n                                          \"format\": {\n                                            \"fill\": {},\n                                            \"font\": {}\n                                          }\n                                        },\n                                        \"series\": [\n                                          {\n                                            \"format\": {\n                                              \"fill\": {},\n                                              \"line\": {}\n                                            },\n                                            \"points\": [\n                                              {\n                                                \"format\": {\n                                                  \"fill\": {}\n                                                },\n                                                \"value\": {}\n                                              }\n                                            ]\n                                          }\n                                        ],\n                                        \"title\": {\n                                          \"format\": {\n                                            \"fill\": {},\n                                            \"font\": {}\n                                          }\n                                        },\n                                        \"worksheet\": {}\n                                      }\n                                    ],\n                                    \"names\": [\n                                      {}\n                                    ],\n                                    \"pivotTables\": [\n                                      {\n                                        \"worksheet\": {}\n                                      }\n                                    ],\n                                    \"protection\": {\n                                      \"options\": {}\n                                    },\n                                    \"tables\": [\n                                      {\n                                        \"columns\": [\n                                          {\n                                            \"filter\": {\n                                              \"criteria\": {\n                                                \"icon\": {},\n                                                \"values\": {}\n                                              }\n                                            },\n                                            \"values\": {}\n                                          }\n                                        ],\n                                        \"rows\": [\n                                          {\n                                            \"values\": {}\n                                          }\n                                        ],\n                                        \"sort\": {\n                                          \"fields\": [\n                                            {\n                                              \"icon\": {}\n                                            }\n                                          ]\n                                        },\n                                        \"worksheet\": {}\n                                      }\n                                    ]\n                                  }\n                                }\n                              ],\n                              \"operations\": [\n                                {\n                                  \"error\": {\n                                    \"innerError\": {}\n                                  }\n                                }\n                              ],\n                              \"tables\": [\n                                {}\n                              ],\n                              \"worksheets\": [\n                                {}\n                              ]\n                            }\n                          }\n                        }\n                      ],\n                      \"create\": {},\n                      \"delete\": {},\n                      \"edit\": {},\n                      \"incompleteData\": {},\n                      \"move\": {}\n                    },\n                    \"itemActivityStats\": [\n                      {}\n                    ],\n                    \"lastSevenDays\": {}\n                  },\n                  \"columns\": [\n                    {\n                      \"boolean\": {},\n                      \"calculated\": {},\n                      \"choice\": {\n                        \"choices\": [\n                          null\n                        ]\n                      },\n                      \"contentApprovalStatus\": {},\n                      \"currency\": {},\n                      \"dateTime\": {},\n                      \"defaultValue\": {},\n                      \"geolocation\": {},\n                      \"hyperlinkOrPicture\": {},\n                      \"lookup\": {},\n                      \"number\": {},\n                      \"personOrGroup\": {},\n                      \"sourceColumn\": {},\n                      \"sourceContentType\": {},\n                      \"term\": {\n                        \"parentTerm\": {\n                          \"children\": [\n                            {}\n                          ],\n                          \"descriptions\": [\n                            {}\n                          ],\n                          \"labels\": [\n                            {}\n                          ],\n                          \"properties\": [\n                            {}\n                          ],\n                          \"relations\": [\n                            {\n                              \"fromTerm\": {},\n                              \"set\": {\n                                \"children\": [\n                                  {}\n                                ],\n                                \"localizedNames\": [\n                                  {}\n                                ],\n                                \"parentGroup\": {\n                                  \"sets\": [\n                                    {}\n                                  ]\n                                },\n                                \"properties\": [\n                                  {}\n                                ],\n                                \"relations\": [\n                                  {}\n                                ],\n                                \"terms\": [\n                                  {}\n                                ]\n                              },\n                              \"toTerm\": {}\n                            }\n                          ],\n                          \"set\": {}\n                        },\n                        \"termSet\": {}\n                      },\n                      \"text\": {},\n                      \"thumbnail\": {},\n                      \"validation\": {\n                        \"descriptions\": [\n                          {}\n                        ]\n                      }\n                    }\n                  ],\n                  \"contentTypes\": [\n                    {\n                      \"associatedHubsUrls\": [\n                        null\n                      ],\n                      \"base\": {},\n                      \"baseTypes\": [\n                        {}\n                      ],\n                      \"columnLinks\": [\n                        {}\n                      ],\n                      \"columnPositions\": [\n                        {}\n                      ],\n                      \"columns\": [\n                        {}\n                      ],\n                      \"documentSet\": {\n                        \"allowedContentTypes\": [\n                          {}\n                        ],\n                        \"defaultContents\": [\n                          {\n                            \"contentType\": {}\n                          }\n                        ],\n                        \"sharedColumns\": [\n                          {}\n                        ],\n                        \"welcomePageColumns\": [\n                          {}\n                        ]\n                      },\n                      \"documentTemplate\": {},\n                      \"inheritedFrom\": {},\n                      \"order\": {}\n                    }\n                  ],\n                  \"drive\": {},\n                  \"drives\": [\n                    {}\n                  ],\n                  \"error\": {\n                    \"details\": [\n                      {}\n                    ],\n                    \"innerError\": {\n                      \"details\": [\n                        {}\n                      ]\n                    }\n                  },\n                  \"externalColumns\": [\n                    {}\n                  ],\n                  \"items\": [\n                    {}\n                  ],\n                  \"lists\": [\n                    {\n                      \"@odata.type\": \"#microsoft.graph.list\",\n                      \"columns\": [\n                        {}\n                      ],\n                      \"contentTypes\": [\n                        {}\n                      ],\n                      \"drive\": {},\n                      \"items\": [\n                        {}\n                      ],\n                      \"list\": {},\n                      \"operations\": [\n                        {\n                          \"error\": {}\n                        }\n                      ],\n                      \"sharepointIds\": {},\n                      \"subscriptions\": [\n                        {}\n                      ],\n                      \"system\": {}\n                    }\n                  ],\n                  \"onenote\": {\n                    \"notebooks\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.notebook\",\n                        \"createdBy\": {},\n                        \"lastModifiedBy\": {},\n                        \"links\": {\n                          \"oneNoteClientUrl\": {},\n                          \"oneNoteWebUrl\": {}\n                        },\n                        \"sectionGroups\": [\n                          {\n                            \"@odata.type\": \"#microsoft.graph.sectionGroup\",\n                            \"parentNotebook\": {},\n                            \"parentSectionGroup\": {},\n                            \"sectionGroups\": [\n                              {}\n                            ],\n                            \"sections\": [\n                              {\n                                \"@odata.type\": \"#microsoft.graph.onenoteSection\",\n                                \"links\": {\n                                  \"oneNoteClientUrl\": {},\n                                  \"oneNoteWebUrl\": {}\n                                },\n                                \"pages\": [\n                                  {\n                                    \"@odata.type\": \"#microsoft.graph.onenotePage\",\n                                    \"links\": {\n                                      \"oneNoteClientUrl\": {},\n                                      \"oneNoteWebUrl\": {}\n                                    },\n                                    \"parentNotebook\": {},\n                                    \"parentSection\": {},\n                                    \"userTags\": [\n                                      null\n                                    ]\n                                  }\n                                ],\n                                \"parentNotebook\": {},\n                                \"parentSectionGroup\": {}\n                              }\n                            ]\n                          }\n                        ],\n                        \"sections\": [\n                          {}\n                        ]\n                      }\n                    ],\n                    \"operations\": [\n                      {\n                        \"error\": {}\n                      }\n                    ],\n                    \"pages\": [\n                      {}\n                    ],\n                    \"resources\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.onenoteResource\"\n                      }\n                    ],\n                    \"sectionGroups\": [\n                      {}\n                    ],\n                    \"sections\": [\n                      {}\n                    ]\n                  },\n                  \"operations\": [\n                    {}\n                  ],\n                  \"permissions\": [\n                    {}\n                  ],\n                  \"root\": {},\n                  \"sharepointIds\": {},\n                  \"siteCollection\": {\n                    \"root\": {}\n                  },\n                  \"sites\": [\n                    {}\n                  ],\n                  \"termStore\": {\n                    \"groups\": [\n                      {}\n                    ],\n                    \"languageTags\": [\n                      null\n                    ],\n                    \"sets\": [\n                      {}\n                    ]\n                  },\n                  \"termStores\": [\n                    {}\n                  ]\n                }\n              ],\n              \"identities\": [\n                {}\n              ],\n              \"imAddresses\": [\n                null\n              ],\n              \"inferenceClassification\": {\n                \"overrides\": [\n                  {\n                    \"senderEmailAddress\": {}\n                  }\n                ]\n              },\n              \"insights\": {\n                \"shared\": [\n                  {\n                    \"lastShared\": {\n                      \"sharedBy\": {},\n                      \"sharingReference\": {}\n                    },\n                    \"lastSharedMethod\": {},\n                    \"resource\": {},\n                    \"resourceReference\": {},\n                    \"resourceVisualization\": {},\n                    \"sharingHistory\": [\n                      {}\n                    ]\n                  }\n                ],\n                \"trending\": [\n                  {\n                    \"resource\": {},\n                    \"resourceReference\": {},\n                    \"resourceVisualization\": {}\n                  }\n                ],\n                \"used\": [\n                  {\n                    \"lastUsed\": {},\n                    \"resource\": {},\n                    \"resourceReference\": {},\n                    \"resourceVisualization\": {}\n                  }\n                ]\n              },\n              \"interests\": [\n                null\n              ],\n              \"joinedTeams\": [\n                {\n                  \"allChannels\": [\n                    {\n                      \"filesFolder\": {},\n                      \"members\": [\n                        {}\n                      ],\n                      \"messages\": [\n                        {}\n                      ],\n                      \"sharedWithTeams\": [\n                        {\n                          \"team\": {},\n                          \"allowedMembers\": [\n                            {}\n                          ]\n                        }\n                      ],\n                      \"tabs\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"channels\": [\n                    {}\n                  ],\n                  \"funSettings\": {},\n                  \"group\": {},\n                  \"guestSettings\": {},\n                  \"incomingChannels\": [\n                    {}\n                  ],\n                  \"installedApps\": [\n                    {}\n                  ],\n                  \"memberSettings\": {},\n                  \"members\": [\n                    {}\n                  ],\n                  \"messagingSettings\": {},\n                  \"operations\": [\n                    {\n                      \"error\": {}\n                    }\n                  ],\n                  \"photo\": {},\n                  \"primaryChannel\": {},\n                  \"schedule\": {\n                    \"offerShiftRequests\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.offerShiftRequest\",\n                        \"lastModifiedBy\": {}\n                      }\n                    ],\n                    \"openShiftChangeRequests\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.openShiftChangeRequest\"\n                      }\n                    ],\n                    \"openShifts\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.openShift\",\n                        \"draftOpenShift\": {\n                          \"@odata.type\": \"#microsoft.graph.openShiftItem\",\n                          \"activities\": [\n                            {\n                              \"theme\": {}\n                            }\n                          ]\n                        },\n                        \"sharedOpenShift\": {}\n                      }\n                    ],\n                    \"provisionStatus\": {},\n                    \"schedulingGroups\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.schedulingGroup\",\n                        \"userIds\": [\n                          null\n                        ]\n                      }\n                    ],\n                    \"shifts\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.shift\",\n                        \"draftShift\": {},\n                        \"sharedShift\": {}\n                      }\n                    ],\n                    \"swapShiftsChangeRequests\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.swapShiftsChangeRequest\"\n                      }\n                    ],\n                    \"timeOffReasons\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.timeOffReason\"\n                      }\n                    ],\n                    \"timeOffRequests\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.timeOffRequest\"\n                      }\n                    ],\n                    \"timesOff\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.timeOff\",\n                        \"draftTimeOff\": {},\n                        \"sharedTimeOff\": {}\n                      }\n                    ],\n                    \"workforceIntegrationIds\": [\n                      null\n                    ]\n                  },\n                  \"summary\": {},\n                  \"tags\": [\n                    {\n                      \"members\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"template\": {}\n                }\n              ],\n              \"licenseAssignmentStates\": [\n                {\n                  \"disabledPlans\": [\n                    null\n                  ]\n                }\n              ],\n              \"licenseDetails\": [\n                {\n                  \"servicePlans\": [\n                    {}\n                  ]\n                }\n              ],\n              \"mailFolders\": [\n                {\n                  \"childFolders\": [\n                    {}\n                  ],\n                  \"messageRules\": [\n                    {\n                      \"actions\": {\n                        \"assignCategories\": [\n                          null\n                        ],\n                        \"forwardAsAttachmentTo\": [\n                          {}\n                        ],\n                        \"forwardTo\": [\n                          {}\n                        ],\n                        \"markImportance\": {},\n                        \"redirectTo\": [\n                          {}\n                        ]\n                      },\n                      \"conditions\": {\n                        \"bodyContains\": [\n                          null\n                        ],\n                        \"bodyOrSubjectContains\": [\n                          null\n                        ],\n                        \"categories\": [\n                          null\n                        ],\n                        \"fromAddresses\": [\n                          {}\n                        ],\n                        \"headerContains\": [\n                          null\n                        ],\n                        \"importance\": {},\n                        \"recipientContains\": [\n                          null\n                        ],\n                        \"senderContains\": [\n                          null\n                        ],\n                        \"sensitivity\": {},\n                        \"sentToAddresses\": [\n                          {}\n                        ],\n                        \"subjectContains\": [\n                          null\n                        ],\n                        \"withinSizeRange\": {}\n                      },\n                      \"exceptions\": {}\n                    }\n                  ],\n                  \"messages\": [\n                    {\n                      \"@odata.type\": \"#microsoft.graph.message\",\n                      \"attachments\": [\n                        {}\n                      ],\n                      \"bccRecipients\": [\n                        {}\n                      ],\n                      \"body\": {},\n                      \"ccRecipients\": [\n                        {}\n                      ],\n                      \"extensions\": [\n                        {}\n                      ],\n                      \"flag\": {\n                        \"completedDateTime\": {},\n                        \"dueDateTime\": {},\n                        \"startDateTime\": {}\n                      },\n                      \"from\": {},\n                      \"importance\": {},\n                      \"inferenceClassification\": {},\n                      \"internetMessageHeaders\": [\n                        {}\n                      ],\n                      \"multiValueExtendedProperties\": [\n                        {}\n                      ],\n                      \"replyTo\": [\n                        {}\n                      ],\n                      \"sender\": {},\n                      \"singleValueExtendedProperties\": [\n                        {}\n                      ],\n                      \"toRecipients\": [\n                        {}\n                      ],\n                      \"uniqueBody\": {}\n                    }\n                  ],\n                  \"multiValueExtendedProperties\": [\n                    {}\n                  ],\n                  \"singleValueExtendedProperties\": [\n                    {}\n                  ]\n                }\n              ],\n              \"mailboxSettings\": {\n                \"automaticRepliesSetting\": {\n                  \"scheduledEndDateTime\": {},\n                  \"scheduledStartDateTime\": {}\n                },\n                \"language\": {},\n                \"workingHours\": {\n                  \"daysOfWeek\": [\n                    {}\n                  ],\n                  \"timeZone\": {}\n                }\n              },\n              \"managedAppRegistrations\": [\n                {\n                  \"appIdentifier\": {},\n                  \"appliedPolicies\": [\n                    {}\n                  ],\n                  \"flaggedReasons\": [\n                    null\n                  ],\n                  \"intendedPolicies\": [\n                    {}\n                  ],\n                  \"operations\": [\n                    {}\n                  ]\n                }\n              ],\n              \"managedDevices\": [\n                {\n                  \"configurationManagerClientEnabledFeatures\": {},\n                  \"deviceActionResults\": [\n                    {}\n                  ],\n                  \"deviceCategory\": {},\n                  \"deviceCompliancePolicyStates\": [\n                    {\n                      \"settingStates\": [\n                        {\n                          \"sources\": [\n                            {}\n                          ]\n                        }\n                      ],\n                      \"state\": {}\n                    }\n                  ],\n                  \"deviceConfigurationStates\": [\n                    {\n                      \"platformType\": {},\n                      \"settingStates\": [\n                        {\n                          \"sources\": [\n                            {}\n                          ],\n                          \"state\": {}\n                        }\n                      ],\n                      \"state\": {}\n                    }\n                  ],\n                  \"deviceHealthAttestationState\": {},\n                  \"users\": [\n                    {}\n                  ]\n                }\n              ],\n              \"manager\": {},\n              \"memberOf\": [\n                {}\n              ],\n              \"messages\": [\n                {}\n              ],\n              \"oauth2PermissionGrants\": [\n                {}\n              ],\n              \"onPremisesExtensionAttributes\": {},\n              \"onPremisesProvisioningErrors\": [\n                {}\n              ],\n              \"onenote\": {},\n              \"onlineMeetings\": [\n                {\n                  \"attendanceReports\": [\n                    {\n                      \"attendanceRecords\": [\n                        {\n                          \"attendanceIntervals\": [\n                            {}\n                          ],\n                          \"identity\": {}\n                        }\n                      ]\n                    }\n                  ],\n                  \"audioConferencing\": {\n                    \"tollFreeNumbers\": [\n                      null\n                    ],\n                    \"tollNumbers\": [\n                      null\n                    ]\n                  },\n                  \"broadcastSettings\": {\n                    \"captions\": {\n                      \"translationLanguages\": [\n                        null\n                      ]\n                    }\n                  },\n                  \"chatInfo\": {},\n                  \"joinInformation\": {},\n                  \"joinMeetingIdSettings\": {},\n                  \"lobbyBypassSettings\": {},\n                  \"participants\": {\n                    \"attendees\": [\n                      {\n                        \"identity\": {}\n                      }\n                    ],\n                    \"organizer\": {}\n                  }\n                }\n              ],\n              \"otherMails\": [\n                null\n              ],\n              \"outlook\": {\n                \"masterCategories\": [\n                  {}\n                ]\n              },\n              \"ownedDevices\": [\n                {}\n              ],\n              \"ownedObjects\": [\n                {}\n              ],\n              \"passwordProfile\": {},\n              \"pastProjects\": [\n                null\n              ],\n              \"people\": [\n                {\n                  \"personType\": {},\n                  \"phones\": [\n                    {}\n                  ],\n                  \"postalAddresses\": [\n                    {}\n                  ],\n                  \"scoredEmailAddresses\": [\n                    {}\n                  ],\n                  \"websites\": [\n                    {}\n                  ]\n                }\n              ],\n              \"photo\": {},\n              \"photos\": [\n                {}\n              ],\n              \"planner\": {\n                \"plans\": [\n                  {\n                    \"buckets\": [\n                      {\n                        \"tasks\": [\n                          {\n                            \"appliedCategories\": {},\n                            \"assignedToTaskBoardFormat\": {\n                              \"orderHintsByAssignee\": {}\n                            },\n                            \"assignments\": {},\n                            \"bucketTaskBoardFormat\": {},\n                            \"completedBy\": {},\n                            \"createdBy\": {},\n                            \"details\": {\n                              \"checklist\": {},\n                              \"references\": {}\n                            },\n                            \"previewType\": {},\n                            \"progressTaskBoardFormat\": {}\n                          }\n                        ]\n                      }\n                    ],\n                    \"container\": {},\n                    \"createdBy\": {},\n                    \"details\": {\n                      \"categoryDescriptions\": {},\n                      \"sharedWith\": {}\n                    },\n                    \"tasks\": [\n                      {}\n                    ]\n                  }\n                ],\n                \"tasks\": [\n                  {}\n                ]\n              },\n              \"presence\": {},\n              \"provisionedPlans\": [\n                {}\n              ],\n              \"proxyAddresses\": [\n                null\n              ],\n              \"registeredDevices\": [\n                {}\n              ],\n              \"responsibilities\": [\n                null\n              ],\n              \"schools\": [\n                null\n              ],\n              \"scopedRoleMemberOf\": [\n                {}\n              ],\n              \"settings\": {\n                \"shiftPreferences\": {\n                  \"@odata.type\": \"#microsoft.graph.shiftPreferences\",\n                  \"availability\": [\n                    {\n                      \"recurrence\": {},\n                      \"timeSlots\": [\n                        {}\n                      ]\n                    }\n                  ]\n                }\n              },\n              \"skills\": [\n                null\n              ],\n              \"teamwork\": {\n                \"associatedTeams\": [\n                  {}\n                ],\n                \"installedApps\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.userScopeTeamsAppInstallation\",\n                    \"chat\": {}\n                  }\n                ]\n              },\n              \"todo\": {\n                \"lists\": [\n                  {\n                    \"extensions\": [\n                      {}\n                    ],\n                    \"tasks\": [\n                      {\n                        \"attachmentSessions\": [\n                          {\n                            \"nextExpectedRanges\": [\n                              null\n                            ]\n                          }\n                        ],\n                        \"attachments\": [\n                          {}\n                        ],\n                        \"body\": {},\n                        \"categories\": [\n                          null\n                        ],\n                        \"checklistItems\": [\n                          {}\n                        ],\n                        \"completedDateTime\": {},\n                        \"dueDateTime\": {},\n                        \"extensions\": [\n                          {}\n                        ],\n                        \"importance\": {},\n                        \"linkedResources\": [\n                          {}\n                        ],\n                        \"recurrence\": {},\n                        \"reminderDateTime\": {},\n                        \"startDateTime\": {}\n                      }\n                    ]\n                  }\n                ]\n              },\n              \"transitiveMemberOf\": [\n                {}\n              ]\n            },\n            \"lastModifiedBy\": {},\n            \"lastModifiedByUser\": {},\n            \"parentReference\": {},\n            \"bundles\": [\n              {}\n            ],\n            \"following\": [\n              {}\n            ],\n            \"items\": [\n              {}\n            ],\n            \"list\": {},\n            \"owner\": {},\n            \"quota\": {\n              \"storagePlanInformation\": {}\n            },\n            \"root\": {},\n            \"sharePointIds\": {},\n            \"special\": [\n              {}\n            ],\n            \"system\": {}\n          },\n          \"drives\": [\n            {}\n          ],\n          \"events\": [\n            {}\n          ],\n          \"extensions\": [\n            {}\n          ],\n          \"groupLifecyclePolicies\": [\n            {}\n          ],\n          \"groupTypes\": [\n            null\n          ],\n          \"licenseProcessingState\": {},\n          \"memberOf\": [\n            {}\n          ],\n          \"members\": [\n            {}\n          ],\n          \"membersWithLicenseErrors\": [\n            {}\n          ],\n          \"onPremisesProvisioningErrors\": [\n            {}\n          ],\n          \"onenote\": {},\n          \"owners\": [\n            {}\n          ],\n          \"permissionGrants\": [\n            {\n              \"@odata.type\": \"#microsoft.graph.resourceSpecificPermissionGrant\"\n            }\n          ],\n          \"photo\": {},\n          \"photos\": [\n            {}\n          ],\n          \"planner\": {\n            \"plans\": [\n              {}\n            ]\n          },\n          \"proxyAddresses\": [\n            null\n          ],\n          \"rejectedSenders\": [\n            {}\n          ],\n          \"settings\": [\n            {\n              \"values\": [\n                {}\n              ]\n            }\n          ],\n          \"sites\": [\n            {}\n          ],\n          \"team\": {},\n          \"threads\": [\n            {}\n          ],\n          \"transitiveMemberOf\": [\n            {}\n          ],\n          \"transitiveMembers\": [\n            {}\n          ]\n        },\n        \"members\": [\n          {\n            \"assignedLicenses\": [\n              {}\n            ],\n            \"assignedPlans\": [\n              {}\n            ],\n            \"assignments\": [\n              {}\n            ],\n            \"businessPhones\": [\n              null\n            ],\n            \"classes\": [\n              {}\n            ],\n            \"createdBy\": {},\n            \"externalSource\": {},\n            \"mailingAddress\": {},\n            \"onPremisesInfo\": {},\n            \"passwordProfile\": {},\n            \"provisionedPlans\": [\n              {}\n            ],\n            \"relatedContacts\": [\n              {}\n            ],\n            \"residenceAddress\": {},\n            \"rubrics\": [\n              {}\n            ],\n            \"schools\": [\n              {}\n            ],\n            \"student\": {},\n            \"taughtClasses\": [\n              {}\n            ],\n            \"teacher\": {},\n            \"user\": {}\n          }\n        ],\n        \"schools\": [\n          {}\n        ],\n        \"teachers\": [\n          {}\n        ],\n        \"term\": {}\n      }\n    ],\n    \"createdBy\": {},\n    \"users\": [\n      {}\n    ]\n  }\n]",
			"routing": {
				"send": {
					"property": "schools",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Education Education Root"
					],
					"operation": [
						"Education Education Root Update Education Root"
					]
				}
			}
		},
		{
			"displayName": "Users",
			"name": "users",
			"type": "json",
			"default": "[\n  {\n    \"assignedLicenses\": [\n      {\n        \"disabledPlans\": [\n          null\n        ]\n      }\n    ],\n    \"assignedPlans\": [\n      {}\n    ],\n    \"assignments\": [\n      {\n        \"assignTo\": {},\n        \"categories\": [\n          {}\n        ],\n        \"createdBy\": {\n          \"application\": {},\n          \"device\": {},\n          \"user\": {}\n        },\n        \"grading\": {},\n        \"instructions\": {},\n        \"lastModifiedBy\": {},\n        \"resources\": [\n          {\n            \"resource\": {\n              \"createdBy\": {},\n              \"lastModifiedBy\": {}\n            }\n          }\n        ],\n        \"rubric\": {\n          \"createdBy\": {},\n          \"description\": {},\n          \"grading\": {},\n          \"lastModifiedBy\": {},\n          \"levels\": [\n            {\n              \"description\": {},\n              \"grading\": {}\n            }\n          ],\n          \"qualities\": [\n            {\n              \"criteria\": [\n                {\n                  \"description\": {}\n                }\n              ],\n              \"description\": {}\n            }\n          ]\n        },\n        \"submissions\": [\n          {\n            \"outcomes\": [\n              {\n                \"lastModifiedBy\": {}\n              }\n            ],\n            \"reassignedBy\": {},\n            \"recipient\": {},\n            \"resources\": [\n              {\n                \"resource\": {}\n              }\n            ],\n            \"returnedBy\": {},\n            \"submittedBy\": {},\n            \"submittedResources\": [\n              {}\n            ],\n            \"unsubmittedBy\": {}\n          }\n        ]\n      }\n    ],\n    \"businessPhones\": [\n      null\n    ],\n    \"classes\": [\n      {\n        \"assignmentCategories\": [\n          {}\n        ],\n        \"assignmentDefaults\": {\n          \"addToCalendarAction\": {},\n          \"addedStudentAction\": {}\n        },\n        \"assignmentSettings\": {},\n        \"assignments\": [\n          {}\n        ],\n        \"course\": {},\n        \"createdBy\": {},\n        \"group\": {\n          \"@odata.type\": \"#microsoft.graph.group\",\n          \"acceptedSenders\": [\n            {}\n          ],\n          \"appRoleAssignments\": [\n            {\n              \"@odata.type\": \"#microsoft.graph.appRoleAssignment\"\n            }\n          ],\n          \"assignedLabels\": [\n            {}\n          ],\n          \"assignedLicenses\": [\n            {}\n          ],\n          \"calendar\": {\n            \"allowedOnlineMeetingProviders\": [\n              null\n            ],\n            \"calendarPermissions\": [\n              {\n                \"allowedRoles\": [\n                  null\n                ],\n                \"emailAddress\": {},\n                \"role\": {}\n              }\n            ],\n            \"calendarView\": [\n              {\n                \"@odata.type\": \"#microsoft.graph.event\",\n                \"categories\": [\n                  null\n                ],\n                \"attachments\": [\n                  {}\n                ],\n                \"attendees\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.attendee\",\n                    \"emailAddress\": {},\n                    \"proposedNewTime\": {\n                      \"end\": {},\n                      \"start\": {}\n                    },\n                    \"status\": {}\n                  }\n                ],\n                \"body\": {\n                  \"contentType\": {}\n                },\n                \"calendar\": {},\n                \"end\": {},\n                \"extensions\": [\n                  {}\n                ],\n                \"instances\": [\n                  {}\n                ],\n                \"location\": {\n                  \"address\": {},\n                  \"coordinates\": {}\n                },\n                \"locations\": [\n                  {}\n                ],\n                \"multiValueExtendedProperties\": [\n                  {\n                    \"value\": [\n                      null\n                    ]\n                  }\n                ],\n                \"onlineMeeting\": {\n                  \"phones\": [\n                    {}\n                  ],\n                  \"tollFreeNumbers\": [\n                    null\n                  ]\n                },\n                \"onlineMeetingProvider\": {},\n                \"organizer\": {},\n                \"recurrence\": {\n                  \"pattern\": {\n                    \"daysOfWeek\": [\n                      null\n                    ],\n                    \"firstDayOfWeek\": {}\n                  },\n                  \"range\": {}\n                },\n                \"responseStatus\": {},\n                \"singleValueExtendedProperties\": [\n                  {}\n                ],\n                \"start\": {}\n              }\n            ],\n            \"defaultOnlineMeetingProvider\": {},\n            \"events\": [\n              {}\n            ],\n            \"multiValueExtendedProperties\": [\n              {}\n            ],\n            \"owner\": {},\n            \"singleValueExtendedProperties\": [\n              {}\n            ]\n          },\n          \"calendarView\": [\n            {}\n          ],\n          \"conversations\": [\n            {\n              \"threads\": [\n                {\n                  \"ccRecipients\": [\n                    {}\n                  ],\n                  \"posts\": [\n                    {\n                      \"@odata.type\": \"#microsoft.graph.post\",\n                      \"attachments\": [\n                        {}\n                      ],\n                      \"body\": {},\n                      \"extensions\": [\n                        {}\n                      ],\n                      \"from\": {},\n                      \"inReplyTo\": {},\n                      \"multiValueExtendedProperties\": [\n                        {}\n                      ],\n                      \"newParticipants\": [\n                        {}\n                      ],\n                      \"sender\": {},\n                      \"singleValueExtendedProperties\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"toRecipients\": [\n                    {}\n                  ],\n                  \"uniqueSenders\": [\n                    null\n                  ]\n                }\n              ],\n              \"uniqueSenders\": [\n                null\n              ]\n            }\n          ],\n          \"createdOnBehalfOf\": {},\n          \"drive\": {\n            \"@odata.type\": \"#microsoft.graph.drive\",\n            \"createdBy\": {},\n            \"createdByUser\": {\n              \"@odata.type\": \"#microsoft.graph.user\",\n              \"activities\": [\n                {\n                  \"contentInfo\": {},\n                  \"historyItems\": [\n                    {\n                      \"activity\": {}\n                    }\n                  ],\n                  \"status\": {},\n                  \"visualElements\": {\n                    \"attribution\": {},\n                    \"content\": {}\n                  }\n                }\n              ],\n              \"agreementAcceptances\": [\n                {}\n              ],\n              \"appRoleAssignments\": [\n                {}\n              ],\n              \"assignedLicenses\": [\n                {}\n              ],\n              \"assignedPlans\": [\n                {}\n              ],\n              \"authentication\": {\n                \"emailMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.emailAuthenticationMethod\"\n                  }\n                ],\n                \"fido2Methods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.fido2AuthenticationMethod\",\n                    \"attestationCertificates\": [\n                      null\n                    ]\n                  }\n                ],\n                \"methods\": [\n                  {}\n                ],\n                \"microsoftAuthenticatorMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.microsoftAuthenticatorAuthenticationMethod\",\n                    \"device\": {\n                      \"@odata.type\": \"#microsoft.graph.device\",\n                      \"alternativeSecurityIds\": [\n                        {}\n                      ],\n                      \"extensions\": [\n                        {}\n                      ],\n                      \"memberOf\": [\n                        {}\n                      ],\n                      \"physicalIds\": [\n                        null\n                      ],\n                      \"registeredOwners\": [\n                        {}\n                      ],\n                      \"registeredUsers\": [\n                        {}\n                      ],\n                      \"systemLabels\": [\n                        null\n                      ],\n                      \"transitiveMemberOf\": [\n                        {}\n                      ]\n                    }\n                  }\n                ],\n                \"operations\": [\n                  {}\n                ],\n                \"passwordMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.passwordAuthenticationMethod\"\n                  }\n                ],\n                \"phoneMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.phoneAuthenticationMethod\"\n                  }\n                ],\n                \"softwareOathMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.softwareOathAuthenticationMethod\"\n                  }\n                ],\n                \"temporaryAccessPassMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.temporaryAccessPassAuthenticationMethod\"\n                  }\n                ],\n                \"windowsHelloForBusinessMethods\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.windowsHelloForBusinessAuthenticationMethod\",\n                    \"device\": {}\n                  }\n                ]\n              },\n              \"authorizationInfo\": {\n                \"certificateUserIds\": [\n                  null\n                ]\n              },\n              \"businessPhones\": [\n                null\n              ],\n              \"calendar\": {},\n              \"calendarGroups\": [\n                {\n                  \"calendars\": [\n                    {}\n                  ]\n                }\n              ],\n              \"calendarView\": [\n                {}\n              ],\n              \"calendars\": [\n                {}\n              ],\n              \"chats\": [\n                {\n                  \"installedApps\": [\n                    {\n                      \"teamsApp\": {\n                        \"appDefinitions\": [\n                          {\n                            \"bot\": {},\n                            \"createdBy\": {}\n                          }\n                        ]\n                      },\n                      \"teamsAppDefinition\": {}\n                    }\n                  ],\n                  \"lastMessagePreview\": {\n                    \"body\": {},\n                    \"eventDetail\": {},\n                    \"from\": {\n                      \"@odata.type\": \"#microsoft.graph.chatMessageFromIdentitySet\"\n                    }\n                  },\n                  \"members\": [\n                    {\n                      \"roles\": [\n                        null\n                      ]\n                    }\n                  ],\n                  \"messages\": [\n                    {\n                      \"attachments\": [\n                        {}\n                      ],\n                      \"body\": {},\n                      \"channelIdentity\": {},\n                      \"eventDetail\": {},\n                      \"from\": {},\n                      \"hostedContents\": [\n                        {}\n                      ],\n                      \"mentions\": [\n                        {\n                          \"mentioned\": {\n                            \"@odata.type\": \"#microsoft.graph.chatMessageMentionedIdentitySet\",\n                            \"conversation\": {\n                              \"@odata.type\": \"#microsoft.graph.teamworkConversationIdentity\"\n                            }\n                          }\n                        }\n                      ],\n                      \"messageType\": {},\n                      \"policyViolation\": {\n                        \"policyTip\": {\n                          \"matchedConditionDescriptions\": [\n                            null\n                          ]\n                        }\n                      },\n                      \"reactions\": [\n                        {\n                          \"user\": {\n                            \"@odata.type\": \"#microsoft.graph.chatMessageReactionIdentitySet\"\n                          }\n                        }\n                      ],\n                      \"replies\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"onlineMeetingInfo\": {\n                    \"organizer\": {\n                      \"@odata.type\": \"#microsoft.graph.teamworkUserIdentity\"\n                    }\n                  },\n                  \"pinnedMessages\": [\n                    {\n                      \"message\": {}\n                    }\n                  ],\n                  \"tabs\": [\n                    {\n                      \"configuration\": {},\n                      \"teamsApp\": {}\n                    }\n                  ],\n                  \"viewpoint\": {}\n                }\n              ],\n              \"contactFolders\": [\n                {\n                  \"childFolders\": [\n                    {}\n                  ],\n                  \"contacts\": [\n                    {\n                      \"@odata.type\": \"#microsoft.graph.contact\",\n                      \"businessAddress\": {},\n                      \"businessPhones\": [\n                        null\n                      ],\n                      \"children\": [\n                        null\n                      ],\n                      \"emailAddresses\": [\n                        {}\n                      ],\n                      \"extensions\": [\n                        {}\n                      ],\n                      \"homeAddress\": {},\n                      \"homePhones\": [\n                        null\n                      ],\n                      \"imAddresses\": [\n                        null\n                      ],\n                      \"multiValueExtendedProperties\": [\n                        {}\n                      ],\n                      \"otherAddress\": {},\n                      \"photo\": {},\n                      \"singleValueExtendedProperties\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"multiValueExtendedProperties\": [\n                    {}\n                  ],\n                  \"singleValueExtendedProperties\": [\n                    {}\n                  ]\n                }\n              ],\n              \"contacts\": [\n                {}\n              ],\n              \"createdObjects\": [\n                {}\n              ],\n              \"deviceManagementTroubleshootingEvents\": [\n                {}\n              ],\n              \"directReports\": [\n                {}\n              ],\n              \"drive\": {},\n              \"drives\": [\n                {}\n              ],\n              \"employeeOrgData\": {},\n              \"events\": [\n                {}\n              ],\n              \"extensions\": [\n                {}\n              ],\n              \"followedSites\": [\n                {\n                  \"@odata.type\": \"#microsoft.graph.site\",\n                  \"analytics\": {\n                    \"allTime\": {\n                      \"access\": {},\n                      \"activities\": [\n                        {\n                          \"access\": {},\n                          \"actor\": {},\n                          \"driveItem\": {\n                            \"@odata.type\": \"#microsoft.graph.driveItem\",\n                            \"analytics\": {},\n                            \"audio\": {},\n                            \"bundle\": {\n                              \"album\": {}\n                            },\n                            \"children\": [\n                              {}\n                            ],\n                            \"deleted\": {},\n                            \"file\": {\n                              \"hashes\": {}\n                            },\n                            \"fileSystemInfo\": {},\n                            \"folder\": {\n                              \"view\": {}\n                            },\n                            \"image\": {},\n                            \"listItem\": {\n                              \"@odata.type\": \"#microsoft.graph.listItem\",\n                              \"analytics\": {},\n                              \"contentType\": {},\n                              \"documentSetVersions\": [\n                                {\n                                  \"@odata.type\": \"#microsoft.graph.documentSetVersion\",\n                                  \"lastModifiedBy\": {},\n                                  \"publication\": {},\n                                  \"fields\": {},\n                                  \"createdBy\": {},\n                                  \"items\": [\n                                    {}\n                                  ]\n                                }\n                              ],\n                              \"driveItem\": {},\n                              \"fields\": {},\n                              \"sharepointIds\": {},\n                              \"versions\": [\n                                {}\n                              ]\n                            },\n                            \"location\": {},\n                            \"malware\": {},\n                            \"package\": {},\n                            \"pendingOperations\": {\n                              \"pendingContentUpdate\": {}\n                            },\n                            \"permissions\": [\n                              {\n                                \"grantedTo\": {},\n                                \"grantedToIdentities\": [\n                                  {}\n                                ],\n                                \"grantedToIdentitiesV2\": [\n                                  {\n                                    \"@odata.type\": \"#microsoft.graph.sharePointIdentitySet\",\n                                    \"group\": {},\n                                    \"siteGroup\": {\n                                      \"@odata.type\": \"#microsoft.graph.sharePointIdentity\"\n                                    },\n                                    \"siteUser\": {}\n                                  }\n                                ],\n                                \"grantedToV2\": {},\n                                \"inheritedFrom\": {\n                                  \"sharepointIds\": {}\n                                },\n                                \"invitation\": {\n                                  \"invitedBy\": {}\n                                },\n                                \"link\": {\n                                  \"application\": {}\n                                },\n                                \"roles\": [\n                                  null\n                                ]\n                              }\n                            ],\n                            \"photo\": {},\n                            \"publication\": {},\n                            \"remoteItem\": {\n                              \"createdBy\": {},\n                              \"file\": {},\n                              \"fileSystemInfo\": {},\n                              \"folder\": {},\n                              \"image\": {},\n                              \"lastModifiedBy\": {},\n                              \"package\": {},\n                              \"parentReference\": {},\n                              \"shared\": {\n                                \"owner\": {},\n                                \"sharedBy\": {}\n                              },\n                              \"sharepointIds\": {},\n                              \"specialFolder\": {},\n                              \"video\": {}\n                            },\n                            \"root\": {},\n                            \"searchResult\": {},\n                            \"shared\": {},\n                            \"sharepointIds\": {},\n                            \"specialFolder\": {},\n                            \"subscriptions\": [\n                              {}\n                            ],\n                            \"thumbnails\": [\n                              {\n                                \"large\": {},\n                                \"medium\": {},\n                                \"small\": {},\n                                \"source\": {}\n                              }\n                            ],\n                            \"versions\": [\n                              {\n                                \"@odata.type\": \"#microsoft.graph.driveItemVersion\"\n                              }\n                            ],\n                            \"video\": {},\n                            \"workbook\": {\n                              \"application\": {},\n                              \"comments\": [\n                                {\n                                  \"replies\": [\n                                    {}\n                                  ]\n                                }\n                              ],\n                              \"functions\": {},\n                              \"names\": [\n                                {\n                                  \"value\": {},\n                                  \"worksheet\": {\n                                    \"charts\": [\n                                      {\n                                        \"axes\": {\n                                          \"categoryAxis\": {\n                                            \"format\": {\n                                              \"font\": {},\n                                              \"line\": {}\n                                            },\n                                            \"majorGridlines\": {\n                                              \"format\": {\n                                                \"line\": {}\n                                              }\n                                            },\n                                            \"majorUnit\": {},\n                                            \"maximum\": {},\n                                            \"minimum\": {},\n                                            \"minorGridlines\": {},\n                                            \"minorUnit\": {},\n                                            \"title\": {\n                                              \"format\": {\n                                                \"font\": {}\n                                              }\n                                            }\n                                          },\n                                          \"seriesAxis\": {},\n                                          \"valueAxis\": {}\n                                        },\n                                        \"dataLabels\": {\n                                          \"format\": {\n                                            \"fill\": {},\n                                            \"font\": {}\n                                          }\n                                        },\n                                        \"format\": {\n                                          \"fill\": {},\n                                          \"font\": {}\n                                        },\n                                        \"legend\": {\n                                          \"format\": {\n                                            \"fill\": {},\n                                            \"font\": {}\n                                          }\n                                        },\n                                        \"series\": [\n                                          {\n                                            \"format\": {\n                                              \"fill\": {},\n                                              \"line\": {}\n                                            },\n                                            \"points\": [\n                                              {\n                                                \"format\": {\n                                                  \"fill\": {}\n                                                },\n                                                \"value\": {}\n                                              }\n                                            ]\n                                          }\n                                        ],\n                                        \"title\": {\n                                          \"format\": {\n                                            \"fill\": {},\n                                            \"font\": {}\n                                          }\n                                        },\n                                        \"worksheet\": {}\n                                      }\n                                    ],\n                                    \"names\": [\n                                      {}\n                                    ],\n                                    \"pivotTables\": [\n                                      {\n                                        \"worksheet\": {}\n                                      }\n                                    ],\n                                    \"protection\": {\n                                      \"options\": {}\n                                    },\n                                    \"tables\": [\n                                      {\n                                        \"columns\": [\n                                          {\n                                            \"filter\": {\n                                              \"criteria\": {\n                                                \"icon\": {},\n                                                \"values\": {}\n                                              }\n                                            },\n                                            \"values\": {}\n                                          }\n                                        ],\n                                        \"rows\": [\n                                          {\n                                            \"values\": {}\n                                          }\n                                        ],\n                                        \"sort\": {\n                                          \"fields\": [\n                                            {\n                                              \"icon\": {}\n                                            }\n                                          ]\n                                        },\n                                        \"worksheet\": {}\n                                      }\n                                    ]\n                                  }\n                                }\n                              ],\n                              \"operations\": [\n                                {\n                                  \"error\": {\n                                    \"innerError\": {}\n                                  }\n                                }\n                              ],\n                              \"tables\": [\n                                {}\n                              ],\n                              \"worksheets\": [\n                                {}\n                              ]\n                            }\n                          }\n                        }\n                      ],\n                      \"create\": {},\n                      \"delete\": {},\n                      \"edit\": {},\n                      \"incompleteData\": {},\n                      \"move\": {}\n                    },\n                    \"itemActivityStats\": [\n                      {}\n                    ],\n                    \"lastSevenDays\": {}\n                  },\n                  \"columns\": [\n                    {\n                      \"boolean\": {},\n                      \"calculated\": {},\n                      \"choice\": {\n                        \"choices\": [\n                          null\n                        ]\n                      },\n                      \"contentApprovalStatus\": {},\n                      \"currency\": {},\n                      \"dateTime\": {},\n                      \"defaultValue\": {},\n                      \"geolocation\": {},\n                      \"hyperlinkOrPicture\": {},\n                      \"lookup\": {},\n                      \"number\": {},\n                      \"personOrGroup\": {},\n                      \"sourceColumn\": {},\n                      \"sourceContentType\": {},\n                      \"term\": {\n                        \"parentTerm\": {\n                          \"children\": [\n                            {}\n                          ],\n                          \"descriptions\": [\n                            {}\n                          ],\n                          \"labels\": [\n                            {}\n                          ],\n                          \"properties\": [\n                            {}\n                          ],\n                          \"relations\": [\n                            {\n                              \"fromTerm\": {},\n                              \"set\": {\n                                \"children\": [\n                                  {}\n                                ],\n                                \"localizedNames\": [\n                                  {}\n                                ],\n                                \"parentGroup\": {\n                                  \"sets\": [\n                                    {}\n                                  ]\n                                },\n                                \"properties\": [\n                                  {}\n                                ],\n                                \"relations\": [\n                                  {}\n                                ],\n                                \"terms\": [\n                                  {}\n                                ]\n                              },\n                              \"toTerm\": {}\n                            }\n                          ],\n                          \"set\": {}\n                        },\n                        \"termSet\": {}\n                      },\n                      \"text\": {},\n                      \"thumbnail\": {},\n                      \"validation\": {\n                        \"descriptions\": [\n                          {}\n                        ]\n                      }\n                    }\n                  ],\n                  \"contentTypes\": [\n                    {\n                      \"associatedHubsUrls\": [\n                        null\n                      ],\n                      \"base\": {},\n                      \"baseTypes\": [\n                        {}\n                      ],\n                      \"columnLinks\": [\n                        {}\n                      ],\n                      \"columnPositions\": [\n                        {}\n                      ],\n                      \"columns\": [\n                        {}\n                      ],\n                      \"documentSet\": {\n                        \"allowedContentTypes\": [\n                          {}\n                        ],\n                        \"defaultContents\": [\n                          {\n                            \"contentType\": {}\n                          }\n                        ],\n                        \"sharedColumns\": [\n                          {}\n                        ],\n                        \"welcomePageColumns\": [\n                          {}\n                        ]\n                      },\n                      \"documentTemplate\": {},\n                      \"inheritedFrom\": {},\n                      \"order\": {}\n                    }\n                  ],\n                  \"drive\": {},\n                  \"drives\": [\n                    {}\n                  ],\n                  \"error\": {\n                    \"details\": [\n                      {}\n                    ],\n                    \"innerError\": {\n                      \"details\": [\n                        {}\n                      ]\n                    }\n                  },\n                  \"externalColumns\": [\n                    {}\n                  ],\n                  \"items\": [\n                    {}\n                  ],\n                  \"lists\": [\n                    {\n                      \"@odata.type\": \"#microsoft.graph.list\",\n                      \"columns\": [\n                        {}\n                      ],\n                      \"contentTypes\": [\n                        {}\n                      ],\n                      \"drive\": {},\n                      \"items\": [\n                        {}\n                      ],\n                      \"list\": {},\n                      \"operations\": [\n                        {\n                          \"error\": {}\n                        }\n                      ],\n                      \"sharepointIds\": {},\n                      \"subscriptions\": [\n                        {}\n                      ],\n                      \"system\": {}\n                    }\n                  ],\n                  \"onenote\": {\n                    \"notebooks\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.notebook\",\n                        \"createdBy\": {},\n                        \"lastModifiedBy\": {},\n                        \"links\": {\n                          \"oneNoteClientUrl\": {},\n                          \"oneNoteWebUrl\": {}\n                        },\n                        \"sectionGroups\": [\n                          {\n                            \"@odata.type\": \"#microsoft.graph.sectionGroup\",\n                            \"parentNotebook\": {},\n                            \"parentSectionGroup\": {},\n                            \"sectionGroups\": [\n                              {}\n                            ],\n                            \"sections\": [\n                              {\n                                \"@odata.type\": \"#microsoft.graph.onenoteSection\",\n                                \"links\": {\n                                  \"oneNoteClientUrl\": {},\n                                  \"oneNoteWebUrl\": {}\n                                },\n                                \"pages\": [\n                                  {\n                                    \"@odata.type\": \"#microsoft.graph.onenotePage\",\n                                    \"links\": {\n                                      \"oneNoteClientUrl\": {},\n                                      \"oneNoteWebUrl\": {}\n                                    },\n                                    \"parentNotebook\": {},\n                                    \"parentSection\": {},\n                                    \"userTags\": [\n                                      null\n                                    ]\n                                  }\n                                ],\n                                \"parentNotebook\": {},\n                                \"parentSectionGroup\": {}\n                              }\n                            ]\n                          }\n                        ],\n                        \"sections\": [\n                          {}\n                        ]\n                      }\n                    ],\n                    \"operations\": [\n                      {\n                        \"error\": {}\n                      }\n                    ],\n                    \"pages\": [\n                      {}\n                    ],\n                    \"resources\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.onenoteResource\"\n                      }\n                    ],\n                    \"sectionGroups\": [\n                      {}\n                    ],\n                    \"sections\": [\n                      {}\n                    ]\n                  },\n                  \"operations\": [\n                    {}\n                  ],\n                  \"permissions\": [\n                    {}\n                  ],\n                  \"root\": {},\n                  \"sharepointIds\": {},\n                  \"siteCollection\": {\n                    \"root\": {}\n                  },\n                  \"sites\": [\n                    {}\n                  ],\n                  \"termStore\": {\n                    \"groups\": [\n                      {}\n                    ],\n                    \"languageTags\": [\n                      null\n                    ],\n                    \"sets\": [\n                      {}\n                    ]\n                  },\n                  \"termStores\": [\n                    {}\n                  ]\n                }\n              ],\n              \"identities\": [\n                {}\n              ],\n              \"imAddresses\": [\n                null\n              ],\n              \"inferenceClassification\": {\n                \"overrides\": [\n                  {\n                    \"senderEmailAddress\": {}\n                  }\n                ]\n              },\n              \"insights\": {\n                \"shared\": [\n                  {\n                    \"lastShared\": {\n                      \"sharedBy\": {},\n                      \"sharingReference\": {}\n                    },\n                    \"lastSharedMethod\": {},\n                    \"resource\": {},\n                    \"resourceReference\": {},\n                    \"resourceVisualization\": {},\n                    \"sharingHistory\": [\n                      {}\n                    ]\n                  }\n                ],\n                \"trending\": [\n                  {\n                    \"resource\": {},\n                    \"resourceReference\": {},\n                    \"resourceVisualization\": {}\n                  }\n                ],\n                \"used\": [\n                  {\n                    \"lastUsed\": {},\n                    \"resource\": {},\n                    \"resourceReference\": {},\n                    \"resourceVisualization\": {}\n                  }\n                ]\n              },\n              \"interests\": [\n                null\n              ],\n              \"joinedTeams\": [\n                {\n                  \"allChannels\": [\n                    {\n                      \"filesFolder\": {},\n                      \"members\": [\n                        {}\n                      ],\n                      \"messages\": [\n                        {}\n                      ],\n                      \"sharedWithTeams\": [\n                        {\n                          \"team\": {},\n                          \"allowedMembers\": [\n                            {}\n                          ]\n                        }\n                      ],\n                      \"tabs\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"channels\": [\n                    {}\n                  ],\n                  \"funSettings\": {},\n                  \"group\": {},\n                  \"guestSettings\": {},\n                  \"incomingChannels\": [\n                    {}\n                  ],\n                  \"installedApps\": [\n                    {}\n                  ],\n                  \"memberSettings\": {},\n                  \"members\": [\n                    {}\n                  ],\n                  \"messagingSettings\": {},\n                  \"operations\": [\n                    {\n                      \"error\": {}\n                    }\n                  ],\n                  \"photo\": {},\n                  \"primaryChannel\": {},\n                  \"schedule\": {\n                    \"offerShiftRequests\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.offerShiftRequest\",\n                        \"lastModifiedBy\": {}\n                      }\n                    ],\n                    \"openShiftChangeRequests\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.openShiftChangeRequest\"\n                      }\n                    ],\n                    \"openShifts\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.openShift\",\n                        \"draftOpenShift\": {\n                          \"@odata.type\": \"#microsoft.graph.openShiftItem\",\n                          \"activities\": [\n                            {\n                              \"theme\": {}\n                            }\n                          ]\n                        },\n                        \"sharedOpenShift\": {}\n                      }\n                    ],\n                    \"provisionStatus\": {},\n                    \"schedulingGroups\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.schedulingGroup\",\n                        \"userIds\": [\n                          null\n                        ]\n                      }\n                    ],\n                    \"shifts\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.shift\",\n                        \"draftShift\": {},\n                        \"sharedShift\": {}\n                      }\n                    ],\n                    \"swapShiftsChangeRequests\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.swapShiftsChangeRequest\"\n                      }\n                    ],\n                    \"timeOffReasons\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.timeOffReason\"\n                      }\n                    ],\n                    \"timeOffRequests\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.timeOffRequest\"\n                      }\n                    ],\n                    \"timesOff\": [\n                      {\n                        \"@odata.type\": \"#microsoft.graph.timeOff\",\n                        \"draftTimeOff\": {},\n                        \"sharedTimeOff\": {}\n                      }\n                    ],\n                    \"workforceIntegrationIds\": [\n                      null\n                    ]\n                  },\n                  \"summary\": {},\n                  \"tags\": [\n                    {\n                      \"members\": [\n                        {}\n                      ]\n                    }\n                  ],\n                  \"template\": {}\n                }\n              ],\n              \"licenseAssignmentStates\": [\n                {\n                  \"disabledPlans\": [\n                    null\n                  ]\n                }\n              ],\n              \"licenseDetails\": [\n                {\n                  \"servicePlans\": [\n                    {}\n                  ]\n                }\n              ],\n              \"mailFolders\": [\n                {\n                  \"childFolders\": [\n                    {}\n                  ],\n                  \"messageRules\": [\n                    {\n                      \"actions\": {\n                        \"assignCategories\": [\n                          null\n                        ],\n                        \"forwardAsAttachmentTo\": [\n                          {}\n                        ],\n                        \"forwardTo\": [\n                          {}\n                        ],\n                        \"markImportance\": {},\n                        \"redirectTo\": [\n                          {}\n                        ]\n                      },\n                      \"conditions\": {\n                        \"bodyContains\": [\n                          null\n                        ],\n                        \"bodyOrSubjectContains\": [\n                          null\n                        ],\n                        \"categories\": [\n                          null\n                        ],\n                        \"fromAddresses\": [\n                          {}\n                        ],\n                        \"headerContains\": [\n                          null\n                        ],\n                        \"importance\": {},\n                        \"recipientContains\": [\n                          null\n                        ],\n                        \"senderContains\": [\n                          null\n                        ],\n                        \"sensitivity\": {},\n                        \"sentToAddresses\": [\n                          {}\n                        ],\n                        \"subjectContains\": [\n                          null\n                        ],\n                        \"withinSizeRange\": {}\n                      },\n                      \"exceptions\": {}\n                    }\n                  ],\n                  \"messages\": [\n                    {\n                      \"@odata.type\": \"#microsoft.graph.message\",\n                      \"attachments\": [\n                        {}\n                      ],\n                      \"bccRecipients\": [\n                        {}\n                      ],\n                      \"body\": {},\n                      \"ccRecipients\": [\n                        {}\n                      ],\n                      \"extensions\": [\n                        {}\n                      ],\n                      \"flag\": {\n                        \"completedDateTime\": {},\n                        \"dueDateTime\": {},\n                        \"startDateTime\": {}\n                      },\n                      \"from\": {},\n                      \"importance\": {},\n                      \"inferenceClassification\": {},\n                      \"internetMessageHeaders\": [\n                        {}\n                      ],\n                      \"multiValueExtendedProperties\": [\n                        {}\n                      ],\n                      \"replyTo\": [\n                        {}\n                      ],\n                      \"sender\": {},\n                      \"singleValueExtendedProperties\": [\n                        {}\n                      ],\n                      \"toRecipients\": [\n                        {}\n                      ],\n                      \"uniqueBody\": {}\n                    }\n                  ],\n                  \"multiValueExtendedProperties\": [\n                    {}\n                  ],\n                  \"singleValueExtendedProperties\": [\n                    {}\n                  ]\n                }\n              ],\n              \"mailboxSettings\": {\n                \"automaticRepliesSetting\": {\n                  \"scheduledEndDateTime\": {},\n                  \"scheduledStartDateTime\": {}\n                },\n                \"language\": {},\n                \"workingHours\": {\n                  \"daysOfWeek\": [\n                    {}\n                  ],\n                  \"timeZone\": {}\n                }\n              },\n              \"managedAppRegistrations\": [\n                {\n                  \"appIdentifier\": {},\n                  \"appliedPolicies\": [\n                    {}\n                  ],\n                  \"flaggedReasons\": [\n                    null\n                  ],\n                  \"intendedPolicies\": [\n                    {}\n                  ],\n                  \"operations\": [\n                    {}\n                  ]\n                }\n              ],\n              \"managedDevices\": [\n                {\n                  \"configurationManagerClientEnabledFeatures\": {},\n                  \"deviceActionResults\": [\n                    {}\n                  ],\n                  \"deviceCategory\": {},\n                  \"deviceCompliancePolicyStates\": [\n                    {\n                      \"settingStates\": [\n                        {\n                          \"sources\": [\n                            {}\n                          ]\n                        }\n                      ],\n                      \"state\": {}\n                    }\n                  ],\n                  \"deviceConfigurationStates\": [\n                    {\n                      \"platformType\": {},\n                      \"settingStates\": [\n                        {\n                          \"sources\": [\n                            {}\n                          ],\n                          \"state\": {}\n                        }\n                      ],\n                      \"state\": {}\n                    }\n                  ],\n                  \"deviceHealthAttestationState\": {},\n                  \"users\": [\n                    {}\n                  ]\n                }\n              ],\n              \"manager\": {},\n              \"memberOf\": [\n                {}\n              ],\n              \"messages\": [\n                {}\n              ],\n              \"oauth2PermissionGrants\": [\n                {}\n              ],\n              \"onPremisesExtensionAttributes\": {},\n              \"onPremisesProvisioningErrors\": [\n                {}\n              ],\n              \"onenote\": {},\n              \"onlineMeetings\": [\n                {\n                  \"attendanceReports\": [\n                    {\n                      \"attendanceRecords\": [\n                        {\n                          \"attendanceIntervals\": [\n                            {}\n                          ],\n                          \"identity\": {}\n                        }\n                      ]\n                    }\n                  ],\n                  \"audioConferencing\": {\n                    \"tollFreeNumbers\": [\n                      null\n                    ],\n                    \"tollNumbers\": [\n                      null\n                    ]\n                  },\n                  \"broadcastSettings\": {\n                    \"captions\": {\n                      \"translationLanguages\": [\n                        null\n                      ]\n                    }\n                  },\n                  \"chatInfo\": {},\n                  \"joinInformation\": {},\n                  \"joinMeetingIdSettings\": {},\n                  \"lobbyBypassSettings\": {},\n                  \"participants\": {\n                    \"attendees\": [\n                      {\n                        \"identity\": {}\n                      }\n                    ],\n                    \"organizer\": {}\n                  }\n                }\n              ],\n              \"otherMails\": [\n                null\n              ],\n              \"outlook\": {\n                \"masterCategories\": [\n                  {}\n                ]\n              },\n              \"ownedDevices\": [\n                {}\n              ],\n              \"ownedObjects\": [\n                {}\n              ],\n              \"passwordProfile\": {},\n              \"pastProjects\": [\n                null\n              ],\n              \"people\": [\n                {\n                  \"personType\": {},\n                  \"phones\": [\n                    {}\n                  ],\n                  \"postalAddresses\": [\n                    {}\n                  ],\n                  \"scoredEmailAddresses\": [\n                    {}\n                  ],\n                  \"websites\": [\n                    {}\n                  ]\n                }\n              ],\n              \"photo\": {},\n              \"photos\": [\n                {}\n              ],\n              \"planner\": {\n                \"plans\": [\n                  {\n                    \"buckets\": [\n                      {\n                        \"tasks\": [\n                          {\n                            \"appliedCategories\": {},\n                            \"assignedToTaskBoardFormat\": {\n                              \"orderHintsByAssignee\": {}\n                            },\n                            \"assignments\": {},\n                            \"bucketTaskBoardFormat\": {},\n                            \"completedBy\": {},\n                            \"createdBy\": {},\n                            \"details\": {\n                              \"checklist\": {},\n                              \"references\": {}\n                            },\n                            \"previewType\": {},\n                            \"progressTaskBoardFormat\": {}\n                          }\n                        ]\n                      }\n                    ],\n                    \"container\": {},\n                    \"createdBy\": {},\n                    \"details\": {\n                      \"categoryDescriptions\": {},\n                      \"sharedWith\": {}\n                    },\n                    \"tasks\": [\n                      {}\n                    ]\n                  }\n                ],\n                \"tasks\": [\n                  {}\n                ]\n              },\n              \"presence\": {},\n              \"provisionedPlans\": [\n                {}\n              ],\n              \"proxyAddresses\": [\n                null\n              ],\n              \"registeredDevices\": [\n                {}\n              ],\n              \"responsibilities\": [\n                null\n              ],\n              \"schools\": [\n                null\n              ],\n              \"scopedRoleMemberOf\": [\n                {\n                  \"roleMemberInfo\": {}\n                }\n              ],\n              \"settings\": {\n                \"shiftPreferences\": {\n                  \"@odata.type\": \"#microsoft.graph.shiftPreferences\",\n                  \"availability\": [\n                    {\n                      \"recurrence\": {},\n                      \"timeSlots\": [\n                        {}\n                      ]\n                    }\n                  ]\n                }\n              },\n              \"skills\": [\n                null\n              ],\n              \"teamwork\": {\n                \"associatedTeams\": [\n                  {}\n                ],\n                \"installedApps\": [\n                  {\n                    \"@odata.type\": \"#microsoft.graph.userScopeTeamsAppInstallation\",\n                    \"chat\": {}\n                  }\n                ]\n              },\n              \"todo\": {\n                \"lists\": [\n                  {\n                    \"extensions\": [\n                      {}\n                    ],\n                    \"tasks\": [\n                      {\n                        \"attachmentSessions\": [\n                          {\n                            \"nextExpectedRanges\": [\n                              null\n                            ]\n                          }\n                        ],\n                        \"attachments\": [\n                          {}\n                        ],\n                        \"body\": {},\n                        \"categories\": [\n                          null\n                        ],\n                        \"checklistItems\": [\n                          {}\n                        ],\n                        \"completedDateTime\": {},\n                        \"dueDateTime\": {},\n                        \"extensions\": [\n                          {}\n                        ],\n                        \"importance\": {},\n                        \"linkedResources\": [\n                          {}\n                        ],\n                        \"recurrence\": {},\n                        \"reminderDateTime\": {},\n                        \"startDateTime\": {}\n                      }\n                    ]\n                  }\n                ]\n              },\n              \"transitiveMemberOf\": [\n                {}\n              ]\n            },\n            \"lastModifiedBy\": {},\n            \"lastModifiedByUser\": {},\n            \"parentReference\": {},\n            \"bundles\": [\n              {}\n            ],\n            \"following\": [\n              {}\n            ],\n            \"items\": [\n              {}\n            ],\n            \"list\": {},\n            \"owner\": {},\n            \"quota\": {\n              \"storagePlanInformation\": {}\n            },\n            \"root\": {},\n            \"sharePointIds\": {},\n            \"special\": [\n              {}\n            ],\n            \"system\": {}\n          },\n          \"drives\": [\n            {}\n          ],\n          \"events\": [\n            {}\n          ],\n          \"extensions\": [\n            {}\n          ],\n          \"groupLifecyclePolicies\": [\n            {}\n          ],\n          \"groupTypes\": [\n            null\n          ],\n          \"licenseProcessingState\": {},\n          \"memberOf\": [\n            {}\n          ],\n          \"members\": [\n            {}\n          ],\n          \"membersWithLicenseErrors\": [\n            {}\n          ],\n          \"onPremisesProvisioningErrors\": [\n            {}\n          ],\n          \"onenote\": {},\n          \"owners\": [\n            {}\n          ],\n          \"permissionGrants\": [\n            {\n              \"@odata.type\": \"#microsoft.graph.resourceSpecificPermissionGrant\"\n            }\n          ],\n          \"photo\": {},\n          \"photos\": [\n            {}\n          ],\n          \"planner\": {\n            \"plans\": [\n              {}\n            ]\n          },\n          \"proxyAddresses\": [\n            null\n          ],\n          \"rejectedSenders\": [\n            {}\n          ],\n          \"settings\": [\n            {\n              \"values\": [\n                {}\n              ]\n            }\n          ],\n          \"sites\": [\n            {}\n          ],\n          \"team\": {},\n          \"threads\": [\n            {}\n          ],\n          \"transitiveMemberOf\": [\n            {}\n          ],\n          \"transitiveMembers\": [\n            {}\n          ]\n        },\n        \"members\": [\n          {}\n        ],\n        \"schools\": [\n          {\n            \"@odata.type\": \"#microsoft.graph.educationSchool\",\n            \"externalSource\": {},\n            \"address\": {},\n            \"administrativeUnit\": {\n              \"@odata.type\": \"#microsoft.graph.administrativeUnit\",\n              \"extensions\": [\n                {}\n              ],\n              \"members\": [\n                {}\n              ],\n              \"scopedRoleMembers\": [\n                {}\n              ]\n            },\n            \"classes\": [\n              {}\n            ],\n            \"createdBy\": {},\n            \"users\": [\n              {}\n            ]\n          }\n        ],\n        \"teachers\": [\n          {}\n        ],\n        \"term\": {}\n      }\n    ],\n    \"createdBy\": {},\n    \"externalSource\": {},\n    \"mailingAddress\": {},\n    \"onPremisesInfo\": {},\n    \"passwordProfile\": {},\n    \"provisionedPlans\": [\n      {}\n    ],\n    \"relatedContacts\": [\n      {}\n    ],\n    \"residenceAddress\": {},\n    \"rubrics\": [\n      {}\n    ],\n    \"schools\": [\n      {}\n    ],\n    \"student\": {},\n    \"taughtClasses\": [\n      {}\n    ],\n    \"teacher\": {},\n    \"user\": {}\n  }\n]",
			"routing": {
				"send": {
					"property": "users",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Education Education Root"
					],
					"operation": [
						"Education Education Root Update Education Root"
					]
				}
			}
		},
];
