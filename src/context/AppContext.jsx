import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PROJECTS, INITIAL_COMPLAINTS } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('gramsetu_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [complaints, setComplaints] = useState(() => {
    const saved = localStorage.getItem('gramsetu_complaints');
    return saved ? JSON.parse(saved) : INITIAL_COMPLAINTS;
  });

  // Default role is 'citizen'. Can be changed to 'panchayat' or 'district'.
  const [currentUser, setCurrentUser] = useState(() => {
    return localStorage.getItem('gramsetu_user_role') || 'citizen';
  });

  // Toast notification state
  const [toasts, setToasts] = useState([]);
  // System activity logs/notifications
  const [notifications, setNotifications] = useState([
    {
      id: "nt-1",
      title: "New Fund Request Approval Required",
      message: "Panchayat Secretary Rajesh Kumar requested ₹4.5 Lakhs for Project PRJ-2026-001.",
      type: "warning",
      date: "2026-07-04 10:30 AM",
      read: false,
      role: "district"
    },
    {
      id: "nt-2",
      title: "Citizen Complaint Filed",
      message: "A new complaint has been filed regarding Project PRJ-2026-005 in Kishanpur village.",
      type: "danger",
      date: "2026-07-04 11:15 AM",
      read: false,
      role: "district"
    },
    {
      id: "nt-3",
      title: "Project Progress Updated",
      message: "Overhead Water Tank construction in Rampur is now 80% complete.",
      type: "info",
      date: "2026-07-04 09:00 AM",
      read: true,
      role: "citizen"
    }
  ]);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('gramsetu_projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('gramsetu_complaints', JSON.stringify(complaints));
  }, [complaints]);

  useEffect(() => {
    localStorage.setItem('gramsetu_user_role', currentUser);
  }, [currentUser]);

  // Toast handlers
  const showToast = (message, type = 'info') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Change active persona/role
  const changeRole = (role) => {
    setCurrentUser(role);
    showToast(`Role switched to ${role.charAt(0).toUpperCase() + role.slice(1)} Dashboard`, 'info');
  };

  // 1. Create a Project
  const addProject = (projectData) => {
    const hash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
    const ipfs = 'Qm' + Array.from({length: 44}, () => 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'[Math.floor(Math.random()*62)]).join('');
    
    const newProject = {
      ...projectData,
      id: `PRJ-2026-0${projects.length + 1}`,
      budget: Number(projectData.budget),
      fundReleased: 0,
      fundUsed: 0,
      completionPercentage: 0,
      status: "Approved",
      approvalDate: new Date().toISOString().split('T')[0],
      latitude: projectData.latitude || "25.6000",
      longitude: projectData.longitude || "85.1200",
      geoTaggedImages: [],
      blockchainHash: hash,
      IPFSHash: ipfs,
      citizenComplaints: [],
      documents: projectData.documents || [],
      timeline: [
        {
          date: new Date().toISOString().split('T')[0],
          title: "Project Registered & Approved",
          description: `Administrative approval granted for ${projectData.projectName} under ${projectData.department} department. Block verified.`,
          status: "Approved",
          blockNumber: 109000 + projects.length,
          txHash: hash.substring(0, 10) + '...' + hash.substring(58)
        }
      ]
    };

    setProjects((prev) => [newProject, ...prev]);

    // Send notification
    const newNotif = {
      id: `nt-${Date.now()}`,
      title: "New Project Approved",
      message: `Project ${newProject.projectName} registered successfully. Initial blockchain block generated.`,
      type: "success",
      date: new Date().toLocaleString(),
      read: false,
      role: "citizen"
    };
    setNotifications((prev) => [newNotif, ...prev]);
    showToast("Project Created & Registered on Blockchain!", "success");
  };

  // 2. Update Progress & Upload Geo-tagged Photo
  const updateProjectProgress = (projectId, progressPercent, status, logDescription, imageUrl, lat, lng) => {
    setProjects((prevProjects) => {
      return prevProjects.map((p) => {
        if (p.id !== projectId) return p;

        const newTimelineEntry = {
          date: new Date().toISOString().split('T')[0],
          title: `Progress Update: ${progressPercent}%`,
          description: logDescription,
          status: status,
          blockNumber: p.timeline.length ? p.timeline[p.timeline.length - 1].blockNumber + Math.floor(Math.random() * 50) + 1 : 109000,
          txHash: '0x' + Array.from({length: 8}, () => Math.floor(Math.random()*16).toString(16)).join('') + '...' + Array.from({length: 4}, () => Math.floor(Math.random()*16).toString(16)).join('')
        };

        const updatedImages = [...p.geoTaggedImages];
        if (imageUrl) {
          updatedImages.push({
            url: imageUrl,
            timestamp: new Date().toLocaleString(),
            description: logDescription,
            latitude: lat || p.latitude,
            longitude: lng || p.longitude,
            status: "Verified"
          });
          newTimelineEntry.image = imageUrl;
        }

        // Simulate local spending
        const newUsed = Math.min(p.fundReleased, p.fundUsed + Math.floor(p.fundReleased * (progressPercent - p.completionPercentage) / 100));

        return {
          ...p,
          completionPercentage: progressPercent,
          status: status,
          geoTaggedImages: updatedImages,
          fundUsed: newUsed > p.fundUsed ? newUsed : p.fundUsed,
          timeline: [...p.timeline, newTimelineEntry]
        };
      });
    });

    const project = projects.find(p => p.id === projectId);
    const newNotif = {
      id: `nt-${Date.now()}`,
      title: "Project Progress Updated",
      message: `${project?.projectName || 'Project'} updated to ${progressPercent}% (${status}).`,
      type: "info",
      date: new Date().toLocaleString(),
      read: false,
      role: "citizen"
    };
    setNotifications((prev) => [newNotif, ...prev]);
    showToast("Project Progress Updated Successfully", "success");
  };

  // 3. Release Funds Request (Panchayat requests -> District approves)
  const requestProjectFunds = (projectId, amount) => {
    const amountNum = Number(amount);
    const proj = projects.find(p => p.id === projectId);
    if (!proj) return;

    if (proj.fundReleased + amountNum > proj.budget) {
      showToast("Requested fund exceeds total project budget!", "danger");
      return;
    }

    const newNotif = {
      id: `nt-${Date.now()}`,
      title: "Fund Request Awaiting Approval",
      message: `Panchayat requested release of ₹${amountNum.toLocaleString()} for project ${proj.projectName}.`,
      type: "warning",
      date: new Date().toLocaleString(),
      read: false,
      role: "district",
      metadata: { projectId, amount: amountNum }
    };

    setNotifications((prev) => [newNotif, ...prev]);
    showToast("Fund release request sent to District Officer", "warning");
  };

  // Approve Fund request
  const approveFundRequest = (notificationId, projectId, amount) => {
    setProjects((prev) => {
      return prev.map((p) => {
        if (p.id !== projectId) return p;
        const newReleased = p.fundReleased + amount;
        
        return {
          ...p,
          fundReleased: newReleased,
          timeline: [
            ...p.timeline,
            {
              date: new Date().toISOString().split('T')[0],
              title: "Funds Disbursed",
              description: `District approved and disbursed ₹${amount.toLocaleString()} on blockchain registry.`,
              status: p.status,
              blockNumber: p.timeline[p.timeline.length - 1].blockNumber + 12,
              txHash: '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('').substring(0, 12) + '...'
            }
          ]
        };
      });
    });

    // Mark notification as read or remove it
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId));

    const proj = projects.find(p => p.id === projectId);
    const newNotif = {
      id: `nt-${Date.now()}`,
      title: "Funds Disbursed",
      message: `₹${amount.toLocaleString()} disbursed for ${proj?.projectName || 'Project'}.`,
      type: "success",
      date: new Date().toLocaleString(),
      read: false,
      role: "panchayat"
    };
    setNotifications((prev) => [newNotif, ...prev]);
    showToast(`Approved release of ₹${amount.toLocaleString()}`, "success");
  };

  // Reject Fund request
  const rejectFundRequest = (notificationId, projectId, amount, reason) => {
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
    
    const proj = projects.find(p => p.id === projectId);
    const newNotif = {
      id: `nt-${Date.now()}`,
      title: "Fund Request Rejected",
      message: `Fund request of ₹${amount.toLocaleString()} for ${proj?.projectName || 'Project'} rejected. Reason: ${reason}`,
      type: "danger",
      date: new Date().toLocaleString(),
      read: false,
      role: "panchayat"
    };
    setNotifications((prev) => [newNotif, ...prev]);
    showToast(`Fund request rejected: ${reason}`, "danger");
  };

  // 4. File a Complaint
  const fileComplaint = (complaintData) => {
    const trackingNo = 'GS-CMP-' + Math.floor(100000 + Math.random() * 900000);
    const newComplaint = {
      ...complaintData,
      id: `COM-2026-0${complaints.length + 1}`,
      trackingNumber: trackingNo,
      status: "Pending Investigation",
      dateFiled: new Date().toISOString().split('T')[0],
      timeline: [
        {
          date: new Date().toISOString().split('T')[0],
          status: "Submitted",
          description: `Complaint successfully registered online by citizen ${complaintData.citizenName || 'Anonymous'}. Tracking number: ${trackingNo}.`
        }
      ]
    };

    setComplaints((prev) => [newComplaint, ...prev]);

    // Link complaint to project
    if (complaintData.projectId) {
      setProjects((prev) => {
        return prev.map((p) => {
          if (p.id !== complaintData.projectId) return p;
          return {
            ...p,
            citizenComplaints: [...p.citizenComplaints, newComplaint.id]
          };
        });
      });
    }

    const newNotif = {
      id: `nt-${Date.now()}`,
      title: "Citizen Complaint Logged",
      message: `Grievance registered for project ID ${complaintData.projectId || 'General'}. ID: ${trackingNo}`,
      type: "danger",
      date: new Date().toLocaleString(),
      read: false,
      role: "district"
    };
    setNotifications((prev) => [newNotif, ...prev]);
    
    showToast(`Complaint Filed! Tracking ID: ${trackingNo}`, "success");
    return trackingNo;
  };

  // 5. Update Complaint Status (District Officer action)
  const updateComplaint = (complaintId, newStatus, logDescription) => {
    setComplaints((prev) => {
      return prev.map((c) => {
        if (c.id !== complaintId) return c;
        return {
          ...c,
          status: newStatus,
          timeline: [
            ...c.timeline,
            {
              date: new Date().toISOString().split('T')[0],
              status: newStatus,
              description: logDescription
            }
          ]
        };
      });
    });

    const cmp = complaints.find(c => c.id === complaintId);
    if (cmp) {
      const newNotif = {
        id: `nt-${Date.now()}`,
        title: "Complaint Status Updated",
        message: `Complaint ${cmp.trackingNumber} is now ${newStatus}.`,
        type: newStatus === "Resolved" ? "success" : "info",
        date: new Date().toLocaleString(),
        read: false,
        role: "citizen"
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }
    showToast(`Complaint status updated to ${newStatus}`, "success");
  };

  // 6. Blockchain Re-verification (Simulates blockchain sync and mining)
  const verifyProjectOnBlockchain = (projectId, onComplete) => {
    showToast("Initiating Blockchain Ledger Scan...", "info");
    
    setTimeout(() => {
      setProjects((prev) => {
        return prev.map((p) => {
          if (p.id !== projectId) return p;
          const randomSuffix = Math.floor(Math.random() * 1000);
          const newHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
          
          return {
            ...p,
            blockchainHash: newHash,
            timeline: [
              ...p.timeline,
              {
                date: new Date().toISOString().split('T')[0],
                title: "Ledger Audited & Verified",
                description: "Blockchain node verification completed. Consensual signature validated.",
                status: p.status,
                blockNumber: p.timeline[p.timeline.length - 1].blockNumber + 1,
                txHash: newHash.substring(0, 12) + "..."
              }
            ]
          };
        });
      });
      showToast("Blockchain Integrity Verified! New Block Mined.", "success");
      if (onComplete) onComplete();
    }, 2500);
  };

  // Mark all notifications as read
  const markNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        projects,
        complaints,
        currentUser,
        toasts,
        notifications,
        changeRole,
        addProject,
        updateProjectProgress,
        requestProjectFunds,
        approveFundRequest,
        rejectFundRequest,
        fileComplaint,
        updateComplaint,
        verifyProjectOnBlockchain,
        markNotificationsRead,
        showToast,
        removeToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
