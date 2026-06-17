import { Mongo } from 'meteor/mongo';
import { Template } from 'meteor/templating';
import Sortable from 'sortablejs';

import './main.html';

export const Tasks = new Mongo.Collection(null);

Template.body.helpers({
  tasks() {
    return Tasks.find({}, { sort: { order: 1 } });
  },

  taskCount() {
    return Tasks.find().count();
  },

  hasTasks() {
    return Tasks.find().count() > 0;
  },

  isWork(category) {
    return category === 'Work';
  },

  isPersonal(category) {
    return category === 'Personal';
  },

  isUrgent(category) {
    return category === 'Urgent';
  }
});

Template.body.onRendered(function () {

  const setupSortable = () => {

    const list = document.getElementById('tasks');

    if (!list) {
      setTimeout(setupSortable, 500);
      return;
    }

    if (list._sortableAttached) return;

    list._sortableAttached = true;

    Sortable.create(list, {
      animation: 200,
      handle: '.drag-handle',
      forceFallback: true,
      fallbackOnBody: true,
      ghostClass: 'sortable-ghost',
      chosenClass: 'sortable-chosen',
      dragClass: 'sortable-drag',

      onEnd() {
        console.log('Task reordered');
      }
    });

    console.log('Drag & Drop Enabled');
  };

  Meteor.defer(setupSortable);
});

Template.body.events({

  'submit .task-form'(event) {

    event.preventDefault();

    const text = event.target.text.value.trim();
    const category = event.target.category.value;

    if (!text) return;

    Tasks.insert({
      _id: Date.now().toString(),
      text,
      category,
      checked: false,
      order: Date.now()
    });

    event.target.text.value = '';
  },

  'click .delete-task'() {
    Tasks.remove(this._id);
  },

  'change .toggle-checked'() {

    Tasks.update(this._id, {
      $set: {
        checked: !this.checked
      }
    });

  }

});