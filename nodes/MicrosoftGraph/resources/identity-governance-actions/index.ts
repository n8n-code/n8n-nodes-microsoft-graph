import type { INodeProperties } from 'n8n-workflow';

export const identityGovernanceActionsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					]
				}
			},
			"options": [
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Accept Recommendations",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Accept Recommendations",
					"action": "Invoke action acceptRecommendations",
					"description": "Allows the acceptance of recommendations on all accessReviewInstanceDecisionItem objects that have not been reviewed on an accessReviewInstance object for which the calling user is a reviewer.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/{{$parameter[\"accessReviewInstance-id\"]}}/microsoft.graph.acceptRecommendations"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Apply Decisions",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Apply Decisions",
					"action": "Invoke action applyDecisions",
					"description": "Apply review decisions on an accessReviewInstance if the decisions were not applied automatically because the autoApplyDecisionsEnabled property is `false` in the review's accessReviewScheduleSettings. The status of the accessReviewInstance must be `Completed` to call this method.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/{{$parameter[\"accessReviewInstance-id\"]}}/microsoft.graph.applyDecisions"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Batch Record Decisions",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Batch Record Decisions",
					"action": "Invoke action batchRecordDecisions",
					"description": "Enables reviewers to review all accessReviewInstanceDecisionItem objects in batches by using **principalId**, **resourceId**, or neither.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/{{$parameter[\"accessReviewInstance-id\"]}}/microsoft.graph.batchRecordDecisions"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Reset Decisions",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Reset Decisions",
					"action": "Invoke action resetDecisions",
					"description": "Resets all accessReviewInstanceDecisionItem objects on an accessReviewInstance to `notReviewed`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/{{$parameter[\"accessReviewInstance-id\"]}}/microsoft.graph.resetDecisions"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Send Reminder",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Send Reminder",
					"action": "Invoke action sendReminder",
					"description": "Send a reminder to the reviewers of an active accessReviewInstance.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/{{$parameter[\"accessReviewInstance-id\"]}}/microsoft.graph.sendReminder"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stop",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stop",
					"action": "Invoke action stop",
					"description": "Stop a currently active accessReviewInstance. After the access review instance stops, the instance status is marked as `Completed`, the reviewers can no longer give input, and the access review decisions are applied. Stopping an instance will not stop future instances. To prevent a recurring access review from starting future instances, update the schedule definition to change its scheduled end date.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/{{$parameter[\"accessReviewInstance-id\"]}}/microsoft.graph.stop"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Stop",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Stop",
					"action": "Invoke action stop",
					"description": "Stop an access review stage that is `inProgress`. After the access review stage stops, the stage **status** will be `Completed` and the reviewers can no longer give input. If there are subsequent stages that depend on the completed stage, the next stage will be created.  The accessReviewInstanceDecisionItem objects will always reflect the last decisions recorded across all stages at that given time, regardless of the status of the stages.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/instances/{{$parameter[\"accessReviewInstance-id\"]}}/stages/{{$parameter[\"accessReviewStage-id\"]}}/microsoft.graph.stop"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Stop",
					"value": "Identity Governance Access Reviews Definitions Access Review Schedule Definition Stop",
					"action": "Invoke action stop",
					"description": "Invoke action stop",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/accessReviews/definitions/{{$parameter[\"accessReviewScheduleDefinition-id\"]}}/microsoft.graph.stop"
						}
					}
				},
				{
					"name": "Identity Governance Access Reviews History Definitions Access Review History Definition Instances Access Review History Instance Generate Download Uri",
					"value": "Identity Governance Access Reviews History Definitions Access Review History Definition Instances Access Review History Instance Generate Download Uri",
					"action": "Invoke action generateDownloadUri",
					"description": "Generates a URI for an accessReviewHistoryInstance object the **status** for which is `done`. Each URI can be used to retrieve the instance's review history data. Each URI is valid for 24 hours and can be retrieved by fetching the **downloadUri** property from the accessReviewHistoryInstance object.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/accessReviews/historyDefinitions/{{$parameter[\"accessReviewHistoryDefinition-id\"]}}/instances/{{$parameter[\"accessReviewHistoryInstance-id\"]}}/microsoft.graph.generateDownloadUri"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Access Packages Access Package Get Applicable Policy Requirements",
					"value": "Identity Governance Entitlement Management Access Packages Access Package Get Applicable Policy Requirements",
					"action": "Invoke action getApplicablePolicyRequirements",
					"description": "In Azure AD entitlement management, this action retrieves a list of accessPackageAssignmentRequestRequirements objects that the currently signed-in user can use to create an accessPackageAssignmentRequest.  Each requirement object corresponds to an access package assignment policy that the currently signed-in user is allowed to request an assignment for.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/accessPackages/{{$parameter[\"accessPackage-id\"]}}/microsoft.graph.getApplicablePolicyRequirements"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Requests Access Package Assignment Request Cancel",
					"value": "Identity Governance Entitlement Management Assignment Requests Access Package Assignment Request Cancel",
					"action": "Invoke action cancel",
					"description": "In Azure AD Entitlement Management, cancel accessPackageAssignmentRequest objects that are in a cancellable state: `accepted`, `pendingApproval`, `pendingNotBefore`, `pendingApprovalEscalated`.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests/{{$parameter[\"accessPackageAssignmentRequest-id\"]}}/microsoft.graph.cancel"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignment Requests Access Package Assignment Request Reprocess",
					"value": "Identity Governance Entitlement Management Assignment Requests Access Package Assignment Request Reprocess",
					"action": "Invoke action reprocess",
					"description": "Invoke action reprocess",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/assignmentRequests/{{$parameter[\"accessPackageAssignmentRequest-id\"]}}/microsoft.graph.reprocess"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Assignments Access Package Assignment Reprocess",
					"value": "Identity Governance Entitlement Management Assignments Access Package Assignment Reprocess",
					"action": "Invoke action reprocess",
					"description": "Invoke action reprocess",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/assignments/{{$parameter[\"accessPackageAssignment-id\"]}}/microsoft.graph.reprocess"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Access Package Get Applicable Policy Requirements",
					"value": "Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Access Package Get Applicable Policy Requirements",
					"action": "Invoke action getApplicablePolicyRequirements",
					"description": "In Azure AD entitlement management, this action retrieves a list of accessPackageAssignmentRequestRequirements objects that the currently signed-in user can use to create an accessPackageAssignmentRequest.  Each requirement object corresponds to an access package assignment policy that the currently signed-in user is allowed to request an assignment for.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/catalogs/{{$parameter[\"accessPackageCatalog-id\"]}}/accessPackages/{{$parameter[\"accessPackage-id\"]}}/microsoft.graph.getApplicablePolicyRequirements"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Get Available Extension Properties",
					"value": "Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Get Available Extension Properties",
					"action": "Invoke action getAvailableExtensionProperties",
					"description": "Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/externalSponsors/microsoft.graph.getAvailableExtensionProperties"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Get By Ids",
					"value": "Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Get By Ids",
					"action": "Invoke action getByIds",
					"description": "Return the directory objects specified in a list of IDs. Some common uses for this function are to:",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/externalSponsors/microsoft.graph.getByIds"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Validate Properties",
					"value": "Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Validate Properties",
					"action": "Invoke action validateProperties",
					"description": "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/externalSponsors/microsoft.graph.validateProperties"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Get Available Extension Properties",
					"value": "Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Get Available Extension Properties",
					"action": "Invoke action getAvailableExtensionProperties",
					"description": "Return all directory extension definitions that have been registered in a directory, including through multi-tenant apps. The following entities support extension properties:\n+ user\n+ group\n+ administrativeUnit\n+ application\n+ device\n+ organization",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/internalSponsors/microsoft.graph.getAvailableExtensionProperties"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Get By Ids",
					"value": "Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Get By Ids",
					"action": "Invoke action getByIds",
					"description": "Return the directory objects specified in a list of IDs. Some common uses for this function are to:",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/internalSponsors/microsoft.graph.getByIds"
						}
					}
				},
				{
					"name": "Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Validate Properties",
					"value": "Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Validate Properties",
					"action": "Invoke action validateProperties",
					"description": "Validate that a Microsoft 365 group's display name or mail nickname complies with naming policies.  Clients can use this API to determine whether a display name or mail nickname is valid before trying to create a Microsoft 365 group. To validate the properties of an existing group, use the group: validateProperties function. The following policy validations are performed for the display name and mail nickname properties:\n1. Validate the prefix and suffix naming policy\n2. Validate the custom banned words policy\n3. Validate that the mail nickname is unique This API only returns the first validation failure that is encountered. If the properties fail multiple validations, only the first validation failure is returned. However, you can validate both the mail nickname and the display name and receive a collection of validation errors if you are only validating the prefix and suffix naming policy. To learn more about configuring naming policies, see Configure naming policy.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/identityGovernance/entitlementManagement/connectedOrganizations/{{$parameter[\"connectedOrganization-id\"]}}/internalSponsors/microsoft.graph.validateProperties"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.acceptRecommendations",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Accept Recommendations"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.applyDecisions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Apply Decisions"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.batchRecordDecisions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Batch Record Decisions"
					]
				}
			}
		},
		{
			"displayName": "Decision",
			"name": "decision",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "decision",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Batch Record Decisions"
					]
				}
			}
		},
		{
			"displayName": "Justification",
			"name": "justification",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "justification",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Batch Record Decisions"
					]
				}
			}
		},
		{
			"displayName": "Principal ID",
			"name": "principalId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "principalId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Batch Record Decisions"
					]
				}
			}
		},
		{
			"displayName": "Resource ID",
			"name": "resourceId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "resourceId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Batch Record Decisions"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.resetDecisions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Reset Decisions"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.sendReminder",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Send Reminder"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/microsoft.graph.stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stop"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/instances/{accessReviewInstance-id}/stages/{accessReviewStage-id}/microsoft.graph.stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Instances Access Review Instance Stages Access Review Stage Stop"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/accessReviews/definitions/{accessReviewScheduleDefinition-id}/microsoft.graph.stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews Definitions Access Review Schedule Definition Stop"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/accessReviews/historyDefinitions/{accessReviewHistoryDefinition-id}/instances/{accessReviewHistoryInstance-id}/microsoft.graph.generateDownloadUri",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Access Reviews History Definitions Access Review History Definition Instances Access Review History Instance Generate Download Uri"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/accessPackages/{accessPackage-id}/microsoft.graph.getApplicablePolicyRequirements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Access Packages Access Package Get Applicable Policy Requirements"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}/microsoft.graph.cancel",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Access Package Assignment Request Cancel"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignmentRequests/{accessPackageAssignmentRequest-id}/microsoft.graph.reprocess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignment Requests Access Package Assignment Request Reprocess"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/assignments/{accessPackageAssignment-id}/microsoft.graph.reprocess",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Assignments Access Package Assignment Reprocess"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/catalogs/{accessPackageCatalog-id}/accessPackages/{accessPackage-id}/microsoft.graph.getApplicablePolicyRequirements",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Catalogs Access Package Catalog Access Packages Access Package Get Applicable Policy Requirements"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/microsoft.graph.getAvailableExtensionProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "Is Synced From On Premises",
			"name": "isSyncedFromOnPremises",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "isSyncedFromOnPremises",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/microsoft.graph.getByIds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "Types",
			"name": "types",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "types",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/externalSponsors/microsoft.graph.validateProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Validate Properties"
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
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "Entity Type",
			"name": "entityType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "entityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Validate Properties"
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
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "On Behalf Of User ID",
			"name": "onBehalfOfUserId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "onBehalfOfUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization External Sponsors Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/microsoft.graph.getAvailableExtensionProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "Is Synced From On Premises",
			"name": "isSyncedFromOnPremises",
			"type": "boolean",
			"default": false,
			"routing": {
				"send": {
					"property": "isSyncedFromOnPremises",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Get Available Extension Properties"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/microsoft.graph.getByIds",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "Ids",
			"name": "ids",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "ids",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "Types",
			"name": "types",
			"type": "json",
			"default": "[\n  null\n]",
			"routing": {
				"send": {
					"property": "types",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Get By Ids"
					]
				}
			}
		},
		{
			"displayName": "POST /identityGovernance/entitlementManagement/connectedOrganizations/{connectedOrganization-id}/internalSponsors/microsoft.graph.validateProperties",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Validate Properties"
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
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "Entity Type",
			"name": "entityType",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "entityType",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Validate Properties"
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
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Validate Properties"
					]
				}
			}
		},
		{
			"displayName": "On Behalf Of User ID",
			"name": "onBehalfOfUserId",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "onBehalfOfUserId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Identity Governance Actions"
					],
					"operation": [
						"Identity Governance Entitlement Management Connected Organizations Connected Organization Internal Sponsors Validate Properties"
					]
				}
			}
		},
];
